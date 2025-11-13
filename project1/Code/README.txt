{\rtf1\ansi\ansicpg1252\cocoartf2576
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww22820\viewh14060\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 Ngaio Hawkins\
\
How the game works:\
- Ball falls initially down (variable circleY -= .0100 to change the Y position)\
- The player moves the blue rectangle on the bottom using \'91a\'92 (left) and \'91d\'92 (right) keys.\
\
- If the ball collides with the right of the blue rectangle, it moves diagonally up / right (variable Right checking if the ball hit the right side and variable circleHitRight check if ball hit both right side and correct Y position)\
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0
\cf0 - If the ball collides with the left of the blue rectangle, it moves diagonally up / left (variable Left checking if the ball hit the right side and variable circleHitLeft check if ball hit both left side and correct Y position)\
- If the ball collides with the center of the blue rectangle, it moves straight up (variable Center checking if the ball hit the center and variable circleHitCenter check if ball hit both center and correct Y position)\
\
- If the ball misses the blue rectangle, the game is lost and \'93Lose!\'94 is displayed on the side. Variable hitBottom checks if circleY is less than -1.0.\
- If the ball hits a rectangle the rectangle disappears. Variables brick(1-12) are turned false if circleBrick(1-12)Top or circleBrick(1-12)Bottom is hit. If its a rectangle in the first row, points get incremented by 10, second row: 20, third row: 30.\
\
- If the ball hits the left wall, it moves diagonally down / right. hitLeftSide checks if circleX has hit side, and sideLeft gets turned true if it has.\
- If the ball hits the right wall, it moves diagonally down / left. hitRightSide checks if circleX has hit side, and sideRight gets turned true if it has.\
- If the ball hits the top ceiling, it moves straight down. hitTop checks if circleY has hit top, and Top gets turned true if it has.\
\
- Ongoing is displayed on the side if the game is neither lost nor won.\
- The game is won if all rectangles disappear and the point total is 240 (\'93Win!\'94 Is displayed on the side). Points are kept track of using printPoint() and win status is updated using winStatus().\
}