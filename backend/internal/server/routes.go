package server

import (
	"net/http"

	"imagine_backend/internal/handler"
	"imagine_backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

// registerRoutes registers all application API routes on the provided Gin engine.
func registerRoutes(router *gin.Engine) {
	// Health check endpoint.
	router.GET("/api/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "ok"})
	})

	api := router.Group("/api")

	// Auth routes (public).
	authHandler := handler.NewAuthHandler()
	auth := api.Group("/auth")
	{
		auth.POST("/register", authHandler.Register)
		auth.POST("/login", authHandler.Login)
	}

	// Protected routes example group.
	protected := api.Group("")
	protected.Use(middleware.JWTAuth())
	{
		// Add protected routes here as the application grows.
		_ = protected // suppress unused warning
	}
}
