package middleware

import (
	"net/http"
	"strings"

	"imagine_backend/internal/auth"

	"github.com/gin-gonic/gin"
)

const UserIDKey = "userID"
const UserEmailKey = "userEmail"

// JWTAuth is a Gin middleware that validates the Authorization Bearer token.
// On success it sets the userID and userEmail keys in the Gin context.
func JWTAuth() gin.HandlerFunc {
	return func(c *gin.Context) {
		authorization := c.GetHeader("Authorization")
		if authorization == "" || !strings.HasPrefix(authorization, "Bearer ") {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"code":    http.StatusUnauthorized,
				"message": "missing or malformed authorization header",
			})
			return
		}

		tokenStr := strings.TrimPrefix(authorization, "Bearer ")
		claims, err := auth.ParseToken(tokenStr)
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"code":    http.StatusUnauthorized,
				"message": "invalid or expired token",
			})
			return
		}

		c.Set(UserIDKey, claims.Sub)
		c.Set(UserEmailKey, claims.Email)
		c.Next()
	}
}
