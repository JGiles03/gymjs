DROP TABLE IF EXISTS users;

CREATE TABLE users (
    user_id INT GENERATED ALWAYS AS IDENTITY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL,
    PRIMARY KEY (user_id)
);

INSERT INTO users (username, password)
VALUES 
    ('test1', 'password1'),
    ('test2', 'password2'),
    ('test3', 'password3');