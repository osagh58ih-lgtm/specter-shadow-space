package model

import "time"

// User represents a registered application user stored in the `users` table.
type User struct {
	ID        uint      `gorm:"primaryKey;index" json:"id"`
	Name      string    `gorm:"type:varchar(255);index" json:"name"`
	Email     string    `gorm:"type:varchar(255);uniqueIndex" json:"email"`
	Password  string    `gorm:"type:varchar(255)" json:"-"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
	DeletedAt *time.Time `gorm:"index" json:"-"`
}

// TableName overrides the default GORM table name to `users`.
func (u *User) TableName() string {
	return "users"
}
