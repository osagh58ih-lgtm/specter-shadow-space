package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

// Config holds all application configuration values loaded from environment variables.
type Config struct {
	Port       string
	Env        string
	DBUser     string
	DBPassword string
	DBName     string
	DBHost     string
	DBPort     string
	DBSchema   string
	JWTSecret  string
}

// AppConfig is the global application configuration instance.
var AppConfig *Config

// LoadConfig reads environment variables and populates AppConfig.
// It attempts to load a .env.<ENV> file before reading from the environment.
func LoadConfig() {
	env := os.Getenv("ENV")
	if env == "" {
		env = "development"
	}

	if err := godotenv.Load(".env." + env); err != nil {
		log.Printf("[Config] No .env.%s file found, reading from environment", env)
	}

	AppConfig = &Config{
		Port:       os.Getenv("PORT"),
		Env:        os.Getenv("ENV"),
		DBUser:     os.Getenv("DB_USER"),
		DBPassword: os.Getenv("DB_PASSWORD"),
		DBName:     os.Getenv("DB_NAME"),
		DBHost:     os.Getenv("DB_HOST"),
		DBPort:     os.Getenv("DB_PORT"),
		DBSchema:   os.Getenv("DB_SCHEMA"),
		JWTSecret:  os.Getenv("JWT_SECRET"),
	}

	if AppConfig.Port == "" {
		AppConfig.Port = "8080"
	}
	if AppConfig.JWTSecret == "" {
		AppConfig.JWTSecret = "your-very-secret-key"
	}
	if AppConfig.DBSchema == "" {
		AppConfig.DBSchema = "public"
	}

	log.Printf("[Config] Loaded configuration for environment: %s", AppConfig.Env)
}
