# Snake Game
# Move with the arrow keys or WASD.
# Eat the red food to grow. Don't hit the walls or yourself.
# Press Space to play again after you lose. Press Esc to quit.

import pygame
import random
import sys

pygame.init()

# window size
WIDTH = 600
HEIGHT = 640
CELL = 20
TOP = 40  # space at the top for the score

screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Snake")
clock = pygame.time.Clock()
font = pygame.font.SysFont(None, 32)

# colors
BLACK = (0, 0, 0)
GREEN = (40, 180, 40)
DARK_GREEN = (20, 120, 20)
RED = (220, 40, 40)
WHITE = (240, 240, 240)
GRAY = (40, 40, 40)

COLS = WIDTH // CELL
ROWS = (HEIGHT - TOP) // CELL


def spawn_food(snake):
    # keep picking a spot until it is not on the snake
    while True:
        x = random.randint(0, COLS - 1)
        y = random.randint(0, ROWS - 1)
        if (x, y) not in snake:
            return (x, y)


def draw_cell(x, y, color):
    rect = pygame.Rect(x * CELL, TOP + y * CELL, CELL - 1, CELL - 1)
    pygame.draw.rect(screen, color, rect)


def draw_game(snake, food, score, game_over):
    screen.fill(BLACK)

    # score bar
    pygame.draw.rect(screen, GRAY, (0, 0, WIDTH, TOP))
    score_text = font.render("Score: " + str(score), True, WHITE)
    screen.blit(score_text, (10, 8))

    # food
    draw_cell(food[0], food[1], RED)

    # snake body, then head a little darker
    for i, (x, y) in enumerate(snake):
        if i == 0:
            draw_cell(x, y, DARK_GREEN)
        else:
            draw_cell(x, y, GREEN)

    if game_over:
        over = font.render("Game Over! Press Space to restart", True, WHITE)
        screen.blit(over, (80, HEIGHT // 2))

    pygame.display.flip()


def reset_game():
    # snake starts in the middle, moving right
    start_x = COLS // 2
    start_y = ROWS // 2
    snake = [(start_x, start_y), (start_x - 1, start_y), (start_x - 2, start_y)]
    direction = (1, 0)
    food = spawn_food(snake)
    score = 0
    return snake, direction, food, score


def main():
    snake, direction, food, score = reset_game()
    next_direction = direction
    game_over = False
    speed = 10  # frames per second, gets a little faster as you score

    running = True
    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    running = False

                # don't let the snake turn back into itself
                if event.key in (pygame.K_UP, pygame.K_w) and direction != (0, 1):
                    next_direction = (0, -1)
                elif event.key in (pygame.K_DOWN, pygame.K_s) and direction != (0, -1):
                    next_direction = (0, 1)
                elif event.key in (pygame.K_LEFT, pygame.K_a) and direction != (1, 0):
                    next_direction = (-1, 0)
                elif event.key in (pygame.K_RIGHT, pygame.K_d) and direction != (-1, 0):
                    next_direction = (1, 0)

                if game_over and event.key == pygame.K_SPACE:
                    snake, direction, food, score = reset_game()
                    next_direction = direction
                    game_over = False
                    speed = 10

        if not game_over:
            direction = next_direction
            head_x = snake[0][0] + direction[0]
            head_y = snake[0][1] + direction[1]
            new_head = (head_x, head_y)

            # hit a wall
            if head_x < 0 or head_x >= COLS or head_y < 0 or head_y >= ROWS:
                game_over = True
            # hit yourself
            # if we are not eating, the tail moves away, so that cell is ok
            else:
                body = snake
                if new_head != food:
                    body = snake[:-1]
                if new_head in body:
                    game_over = True
                else:
                    snake.insert(0, new_head)

                    if new_head == food:
                        score = score + 1
                        food = spawn_food(snake)
                        # speed up a little, but not too much
                        if speed < 18:
                            speed = speed + 0.4
                    else:
                        snake.pop()

        draw_game(snake, food, score, game_over)
        clock.tick(speed)

    pygame.quit()
    sys.exit()


if __name__ == "__main__":
    main()
