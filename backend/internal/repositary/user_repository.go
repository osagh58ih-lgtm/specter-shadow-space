package repositary

import (
	"imagine_backend/internal/db"
	"imagine_backend/internal/model"
)

// UserRepository provides data access methods for the User entity.
type UserRepository struct{}

// NewUserRepository creates a new UserRepository instance.
func NewUserRepository() *UserRepository {
	return &UserRepository{}
}

// CreateUser inserts a new user record into the database.
func (r *UserRepository) CreateUser(user *model.User) error {
	return db.DB.Create(user).Error
}

// FindByEmail retrieves a user by their email address.
func (r *UserRepository) FindByEmail(email string) (*model.User, error) {
	var user model.User
	if err := db.DB.Where("email = ?", email).First(&user).Error; err != nil {
		return nil, err
	}
	return &user, nil
}

// FindByID retrieves a user by their primary key ID.
func (r *UserRepository) FindByID(id uint) (*model.User, error) {
	var user model.User
	if err := db.DB.First(&user, id).Error; err != nil {
		return nil, err
	}
	return &user, nil
}
