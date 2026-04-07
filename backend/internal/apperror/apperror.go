package apperror

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// AppError represents a standardised application error with an HTTP status code and message.
type AppError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
	Err     error  `json:"-"`
}

// Error implements the error interface.
func (a *AppError) Error() string {
	if a.Err != nil {
		return a.Err.Error()
	}
	return a.Message
}

// New creates a new AppError with the given HTTP status code, message, and optional wrapped error.
func New(code int, message string, err error) *AppError {
	return &AppError{
		Code:    code,
		Message: message,
		Err:     err,
	}
}

// BadRequest returns a 400 AppError.
func BadRequest(message string, err error) *AppError {
	return New(http.StatusBadRequest, message, err)
}

// Unauthorized returns a 401 AppError.
func Unauthorized(message string, err error) *AppError {
	return New(http.StatusUnauthorized, message, err)
}

// Forbidden returns a 403 AppError.
func Forbidden(message string, err error) *AppError {
	return New(http.StatusForbidden, message, err)
}

// NotFound returns a 404 AppError.
func NotFound(message string, err error) *AppError {
	return New(http.StatusNotFound, message, err)
}

// InternalServerError returns a 500 AppError.
func InternalServerError(message string, err error) *AppError {
	return New(http.StatusInternalServerError, message, err)
}

// Conflict returns a 409 AppError.
func Conflict(message string, err error) *AppError {
	return New(http.StatusConflict, message, err)
}

// SendError writes the AppError as a JSON response and aborts the Gin context.
func (a *AppError) SendError(c *gin.Context) {
	c.AbortWithStatusJSON(a.Code, gin.H{
		"code":    a.Code,
		"message": a.Message,
	})
}
