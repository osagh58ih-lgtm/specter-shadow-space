package utils

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// SuccessResponse sends a standardised 200 JSON success response.
func SuccessResponse(c *gin.Context, data interface{}) {
	c.JSON(http.StatusOK, gin.H{
		"code":    http.StatusOK,
		"message": "success",
		"data":    data,
	})
}

// CreatedResponse sends a standardised 201 JSON created response.
func CreatedResponse(c *gin.Context, data interface{}) {
	c.JSON(http.StatusCreated, gin.H{
		"code":    http.StatusCreated,
		"message": "created",
		"data":    data,
	})
}

// NoContentResponse sends a 204 No Content response.
func NoContentResponse(c *gin.Context) {
	c.Status(http.StatusNoContent)
}
