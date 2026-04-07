package auth

import (
	"errors"
	"fmt"

	"imagine_backend/config"

	"github.com/golang-jwt/jwt/v5"
)

// Claims represents the JWT payload structure.
type Claims struct {
	Sub   uint   `json:"sub"`
	Email string `json:"email"`
	jwt.RegisteredClaims
}

// ParseToken validates and parses a JWT string, returning the claims on success.
func ParseToken(tokenStr string) (*Claims, error) {
	token, err := jwt.ParseWithClaims(tokenStr, &Claims{}, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(config.AppConfig.JWTSecret), nil
	})
	if err != nil {
		return nil, err
	}

	claims, ok := token.Claims.(*Claims)
	if !ok || !token.Valid {
		return nil, errors.New("invalid token")
	}
	return claims, nil
}
