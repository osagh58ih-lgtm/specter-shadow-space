package services

import (
	"errors"
	"net/http"
	"time"

	"imagine_backend/config"
	"imagine_backend/internal/apperror"
	"imagine_backend/internal/dto"
	"imagine_backend/internal/model"
	"imagine_backend/internal/repositary"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

// AuthService handles authentication business logic.
type AuthService struct {
	userRepo *repositary.UserRepository
}

// NewAuthService creates a new AuthService instance.
func NewAuthService() *AuthService {
	return &AuthService{
		userRepo: repositary.NewUserRepository(),
	}
}

// Register creates a new user account and returns an auth token.
func (s *AuthService) Register(req dto.RegisterRequest) (*dto.AuthResponse, *apperror.AppError) {
	_, err := s.userRepo.FindByEmail(req.Email)
	if err == nil {
		return nil, apperror.Conflict("email already registered", nil)
	}
	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, apperror.InternalServerError("failed to check existing user", err)
	}

	hashed, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, apperror.InternalServerError("failed to hash password", err)
	}

	user := &model.User{
		Name:     req.Name,
		Email:    req.Email,
		Password: string(hashed),
	}
	if err := s.userRepo.CreateUser(user); err != nil {
		return nil, apperror.InternalServerError("failed to create user", err)
	}

	token, appErr := generateJWT(user)
	if appErr != nil {
		return nil, appErr
	}

	return &dto.AuthResponse{
		Token: token,
		User:  dto.UserDTO{ID: user.ID, Name: user.Name, Email: user.Email},
	}, nil
}

// Login validates credentials and returns an auth token.
func (s *AuthService) Login(req dto.LoginRequest) (*dto.AuthResponse, *apperror.AppError) {
	user, err := s.userRepo.FindByEmail(req.Email)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, apperror.New(http.StatusUnauthorized, "invalid email or password", nil)
		}
		return nil, apperror.InternalServerError("failed to fetch user", err)
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(req.Password)); err != nil {
		return nil, apperror.New(http.StatusUnauthorized, "invalid email or password", nil)
	}

	token, appErr := generateJWT(user)
	if appErr != nil {
		return nil, appErr
	}

	return &dto.AuthResponse{
		Token: token,
		User:  dto.UserDTO{ID: user.ID, Name: user.Name, Email: user.Email},
	}, nil
}

// generateJWT creates a signed JWT token for the given user.
func generateJWT(user *model.User) (string, *apperror.AppError) {
	claims := jwt.MapClaims{
		"sub":   user.ID,
		"email": user.Email,
		"exp":   time.Now().Add(72 * time.Hour).Unix(),
		"iat":   time.Now().Unix(),
	}
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	signed, err := token.SignedString([]byte(config.AppConfig.JWTSecret))
	if err != nil {
		return "", apperror.InternalServerError("failed to generate token", err)
	}
	return signed, nil
}
