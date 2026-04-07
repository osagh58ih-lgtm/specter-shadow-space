package middleware

import (
	"net/http"
	"sync"

	"github.com/gin-gonic/gin"
	"golang.org/x/time/rate"
)

// ipLimiter holds a rate limiter instance per IP address.
type ipLimiter struct {
	limiter *rate.Limiter
}

var (
	limiters = make(map[string]*ipLimiter)
	mu       sync.Mutex
)

// getLimiter returns the rate limiter for the given IP, creating one if it does not exist.
func getLimiter(ip string) *rate.Limiter {
	mu.Lock()
	defer mu.Unlock()

	if il, exists := limiters[ip]; exists {
		return il.limiter
	}

	// Allow 10 requests per second with a burst of 20.
	l := rate.NewLimiter(10, 20)
	limiters[ip] = &ipLimiter{limiter: l}
	return l
}

// RateLimiter returns a Gin middleware that limits requests per client IP.
func RateLimiter() gin.HandlerFunc {
	return func(c *gin.Context) {
		limiter := getLimiter(c.ClientIP())
		if !limiter.Allow() {
			c.AbortWithStatusJSON(http.StatusTooManyRequests, gin.H{
				"code":    http.StatusTooManyRequests,
				"message": "too many requests, please slow down",
			})
			return
		}
		c.Next()
	}
}
