DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS exercises;
DROP TABLE IF EXISTS workouts;
DROP TABLE IF EXISTS foods;
DROP TABLE IF EXISTS meals;
DROP TABLE IF EXISTS history_nutrition;
DROP TABLE IF EXISTS history_exercise;

CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL,
    PRIMARY KEY (user_id)
);

CREATE TABLE exercises (
    exercise_id INT GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL,
    primary_muscle VARCHAR(100) NOT NULL,
    secondary_muscles VARCHAR(100)[],
    description VARCHAR(255),
    graphic VARCHAR(255),
    PRIMARY KEY (exercise_id)
);

CREATE TABLE workouts (
    workout_id INT GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL,
    exercises INT[] NOT NULL,
    description VARCHAR(255),
    PRIMARY KEY (workout_id)
);

CREATE TABLE foods (
    food_id INT GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100),
    kcal INT NOT NULL,
    PRIMARY KEY (food_id)
);

CREATE TABLE meals (
    meal_id INT GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(100) NOT NULL,
    ingredients VARCHAR(100)[] NOT NULL,
    receipe VARCHAR(500)[] NOT NULL,
    graphic VARCHAR(255),
    PRIMARY KEY (meal_id)
);

CREATE TABLE history_nutrition (
    history_nutrition_id INT GENERATED ALWAYS AS IDENTITY,
    meal_id INT NOT NULL,
    user_id INT NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (history_nutrition_id),
    FOREIGN KEY (meal_id) REFERENCES meals(meal_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE history_exercise (
    history_exercise_id INT GENERATED ALWAYS AS IDENTITY,
    exercise_id INT NOT NULL,
    user_id INT NOT NULL,
    workout_id INT,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (history_exercise_id),
    FOREIGN KEY (exercise_id) REFERENCES exercises(exercise_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (workout_id) REFERENCES workouts(workout_id)
);

INSERT INTO exercises (name, primary_muscle, secondary_muscles, description, graphic)
VALUES
    ('Squats', 'Quads', ARRAY['Glutes', 'Hamstrings'], 'Barbell on back and squat down', 'https://training.fit/wp-content/uploads/2020/03/kniebeugen-langhantel.png');
    
INSERT INTO exercises (name, primary_muscle, description, graphic)
VALUES
    ('Lateral Raises', 'Delts', 'Stand with a dumbell in each hand, raise the dumbells up and out to the side up to shoulder height', 'https://training.fit/wp-content/uploads/2020/03/seitenheben-kurzhanteln-800x448.png')