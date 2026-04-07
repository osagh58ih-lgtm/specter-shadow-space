package main

import (
	"log"

	"imagine_backend/config"
	"imagine_backend/internal/db"
	"imagine_backend/internal/model"
)

func main() {
	// Load environment configuration.
	config.LoadConfig()

	// Establish database connection.
	db.ConnectToDB()

	// Run AutoMigrate for all registered models.
	if err := db.DB.AutoMigrate(
		&model.User{},
	); err != nil {
		log.Fatalf("[Migration] AutoMigrate failed: %v", err)
	}

	log.Println("[Migration] Database migration completed successfully")
}
