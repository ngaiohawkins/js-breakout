//Ngaio Hawkins

var canvas;
var gl;
var myShaderProgramRect1;
var myShaderProgramRect2;
var myShaderProgramRect3;
var myShaderProgramRect4;
var myShaderProgramCr;

var Points = 0;
var winStatus = "Ongoing";
var rectX = 0.0;
var r = 0.05;

function init() {
    // Set up the canvas
    canvas = document.getElementById("gl-canvas");
    gl = WebGLUtils.setupWebGL(canvas);
    if (!gl) { 
        alert("WebGL is not available"); 
    }

    // Set up the viewport
    gl.viewport(0, 0, 512, 512);   // x, y, width, height
    
    // Set up the background color
    gl.clearColor(1.0, 0.0, 0.0, 1.0);
    
    // Force the WebGL context to clear the color buffer
    gl.clear(gl.COLOR_BUFFER_BIT);

    myShaderProgramRect1 = initShaders(gl, "vertex-shader-rect1", "fragment-shader-rect1");
    gl.useProgram(myShaderProgramRect1);
    drawRectangle();

    myShaderProgramCr = initShaders(gl,"vertex-shader-cr", "fragment-shader-cr");
    gl.useProgram(myShaderProgramCr);
    drawCircle();

    myShaderProgramRect2 = initShaders(gl,"vertex-shader-rect2", "fragment-shader-rect2");
    gl.useProgram(myShaderProgramRect2);
    drawBrick1();

    myShaderProgramRect2 = initShaders(gl,"vertex-shader-rect2", "fragment-shader-rect2");
    gl.useProgram(myShaderProgramRect2);
    drawBrick2();

    myShaderProgramRect2 = initShaders(gl,"vertex-shader-rect2", "fragment-shader-rect2");
    gl.useProgram(myShaderProgramRect2);
    drawBrick3();

    myShaderProgramRect2 = initShaders(gl,"vertex-shader-rect2", "fragment-shader-rect2");
    gl.useProgram(myShaderProgramRect2);
    drawBrick4();

    myShaderProgramRect3 = initShaders(gl,"vertex-shader-rect3", "fragment-shader-rect3");
    gl.useProgram(myShaderProgramRect3);
    drawBrick5();

    myShaderProgramRect3 = initShaders(gl,"vertex-shader-rect3", "fragment-shader-rect3");
    gl.useProgram(myShaderProgramRect3);
    drawBrick6();

    myShaderProgramRect3 = initShaders(gl,"vertex-shader-rect3", "fragment-shader-rect3");
    gl.useProgram(myShaderProgramRect3);
    drawBrick7();

    myShaderProgramRect3 = initShaders(gl,"vertex-shader-rect3", "fragment-shader-rect3");
    gl.useProgram(myShaderProgramRect3);
    drawBrick8();

    myShaderProgramRect4 = initShaders(gl,"vertex-shader-rect4", "fragment-shader-rect4");
    gl.useProgram(myShaderProgramRect4);
    drawBrick9();

    myShaderProgramRect4 = initShaders(gl,"vertex-shader-rect4", "fragment-shader-rect4");
    gl.useProgram(myShaderProgramRect4);
    drawBrick10();

    myShaderProgramRect4 = initShaders(gl,"vertex-shader-rect4", "fragment-shader-rect4");
    gl.useProgram(myShaderProgramRect4);
    drawBrick11();

    myShaderProgramRect4 = initShaders(gl,"vertex-shader-rect4", "fragment-shader-rect4");
    gl.useProgram(myShaderProgramRect4);
    drawBrick12();

    render();
}

function drawRectangle() {  
    // Enter array set up code here
    var p0 = vec2(-0.20 + rectX, -0.85);
    var p1 = vec2(0.20 + rectX, -0.85);
    var p2 = vec2(0.20 + rectX, -0.95);
    var p3 = vec2(-0.20 + rectX, -0.95);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick1() {  
    // Enter array set up code here
    var p0 = vec2(-0.90, 0.25);
    var p1 = vec2(-0.50, 0.25);
    var p2 = vec2(-0.50, 0.35);
    var p3 = vec2(-0.90, 0.35);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect2, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick2() {  
    // Enter array set up code here
    var p0 = vec2(-0.45, 0.25);
    var p1 = vec2(-0.05, 0.25);
    var p2 = vec2(-0.05, 0.35);
    var p3 = vec2(-0.45, 0.35);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick3() {  
    // Enter array set up code here
    var p0 = vec2(0.05, 0.25);
    var p1 = vec2(0.45, 0.25);
    var p2 = vec2(0.45, 0.35);
    var p3 = vec2(0.05, 0.35);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick4() {  
    // Enter array set up code here
    var p0 = vec2(0.50, 0.25);
    var p1 = vec2(0.90, 0.25);
    var p2 = vec2(0.90, 0.35);
    var p3 = vec2(0.50, 0.35);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick5() {  
    // Enter array set up code here
    var p0 = vec2(-0.90, 0.40);
    var p1 = vec2(-0.50, 0.40);
    var p2 = vec2(-0.50, 0.50);
    var p3 = vec2(-0.90, 0.50);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect2, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick6() {  
    // Enter array set up code here
    var p0 = vec2(-0.45, 0.40);
    var p1 = vec2(-0.05, 0.40);
    var p2 = vec2(-0.05, 0.50);
    var p3 = vec2(-0.45, 0.50);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick7() {  
    // Enter array set up code here
    var p0 = vec2(0.05, 0.40);
    var p1 = vec2(0.45, 0.40);
    var p2 = vec2(0.45, 0.50);
    var p3 = vec2(0.05, 0.50);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick8() {  
    // Enter array set up code here
    var p0 = vec2(0.50, 0.40);
    var p1 = vec2(0.90, 0.40);
    var p2 = vec2(0.90, 0.50);
    var p3 = vec2(0.50, 0.50);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick9() {  
    // Enter array set up code here
    var p0 = vec2(-0.90, 0.55);
    var p1 = vec2(-0.50, 0.55);
    var p2 = vec2(-0.50, 0.65);
    var p3 = vec2(-0.90, 0.65);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect2, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick10() {  
    // Enter array set up code here
    var p0 = vec2(-0.45, 0.55);
    var p1 = vec2(-0.05, 0.55);
    var p2 = vec2(-0.05, 0.65);
    var p3 = vec2(-0.45, 0.65);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick11() {  
    // Enter array set up code here
    var p0 = vec2(0.05, 0.55);
    var p1 = vec2(0.45, 0.55);
    var p2 = vec2(0.45, 0.65);
    var p3 = vec2(0.05, 0.65);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawBrick12() {  
    // Enter array set up code here
    var p0 = vec2(0.50, 0.55);
    var p1 = vec2(0.90, 0.55);
    var p2 = vec2(0.90, 0.65);
    var p3 = vec2(0.50, 0.65);
    var arrayOfPoints = [p0, p1, p2, p3];

    // Create a buffer on the graphics card,
    // and send array to the buffer for use
    // in the shaders
    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPoints), gl.STATIC_DRAW);
    
    // Create a pointer that iterates over the
    // array of points in the shader code
    var myPosition = gl.getAttribLocation(myShaderProgramRect1, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);
    
    // Force a draw of the triangle using the
    // 'drawArrays()' call
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
}

function drawCircle(circleX, circleY) {
    // Enter array set up code here
    // Use the parametric form of the circle equations:
    //    x = r cos(theta) + a
    //    y = r sin(theta) + b
    var arrayOfPointsForCircle = [];

    var theta = 0.0;
    var x = circleX;
    var y = circleY;

    var i = 0;
    var n = 50;

    var a = 0.0;

    for (i = 0; i < n; i++) {
        theta = 2.0 * ((Math.PI * i) / n);
        x = circleX + r * Math.cos(theta);
        y = circleY + r * Math.sin(theta); 
        var p = vec2(x, y);
        arrayOfPointsForCircle.push(p);
    }

    var bufferId = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufferId);
    gl.bufferData(gl.ARRAY_BUFFER, flatten(arrayOfPointsForCircle), gl.STATIC_DRAW);

    var myPosition = gl.getAttribLocation(myShaderProgramCr, "myPosition");
    gl.vertexAttribPointer(myPosition, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(myPosition);

    // Enter drawArrays code here
    gl.drawArrays(gl.TRIANGLE_FAN, 0, n);
}

function moveRect(keyCode) {
    if (keyCode == 65) { // 'a' key
        rectX -= 0.075;
    } else if (keyCode == 68) { // 'd' key
        rectX += 0.075;
    }
}

function handleKeyPress(event) {
    var keyCode = event.keyCode;
    moveRect(keyCode);
}

function checkWin(winStatus) {
    return winStatus;
}

function printPoints(Points, brick1, brick2, brick3, brick4, brick5, brick6, brick7, brick8, brick9, brick10, brick11, brick12) {
    var count = 0;

    if (!brick1) (count += 10);
    if (!brick2) (count += 10);
    if (!brick3) (count += 10);
    if (!brick4) (count += 10);
    if (!brick5) (count += 20);
    if (!brick6) (count += 20);
    if (!brick7) (count += 20);
    if (!brick8) (count += 20);
    if (!brick9) (count += 30);
    if (!brick10) (count += 30);
    if (!brick11) (count += 30);
    if (!brick12) (count += 30);

    Points = count;
    return Points;
}

var circleY = -0.25;
var circleX = 0.0;
var circleUp = false;
var circleRight = false;
var circleCenter = false;
var circleLeft = false;

var Top = false;
var sideRight = false;
var sideLeft = false;

var brick1 = true;
var brick2 = true;
var brick3 = true;
var brick4 = true;
var brick5 = true;
var brick6 = true;
var brick7 = true;
var brick8 = true;
var brick9 = true;
var brick10 = true;
var brick11 = true;
var brick12 = true;

function render() {
    gl.clear(gl.COLOR_BUFFER_BIT); // Clear the canvas
    // Check if the circle has collided with the blue rectangle
    var Right = 0.20 + rectX * 2 >= circleX && 0.06667 + rectX * 2 < circleX;
    var Center = -0.06667 + rectX * 2 <= circleX && 0.06667 + rectX * 2 >= circleX;
    var Left = -0.06667 + rectX * 2 > circleX && -0.20 + rectX * 2 <= circleX;

    var circleHitRight = circleY > -0.81 && circleY < -0.80 && Right;
    var circleHitCenter = circleY > -0.81 && circleY < -0.80 && Center; 
    var circleHitLeft = circleY > -0.81 && circleY < -0.80 && Left;   

    var hitTop = circleY > .99 && circleY < 1.01;
    var hitLeftSide = circleX < -.99 && circleX > -1.01;
    var hitRightSide = circleX > .99 && circleX < 1.01;
    var hitBottom = circleY <= -1.00;

    //Row 1
    var circleBrick1Top = circleY > 0.34 && circleY < 0.36 && circleX >= -0.90 && circleX <= -0.50;
    var circleBrick1Bottom = circleY > 0.24 && circleY < 0.26 && circleX >= -0.90 && circleX <= -0.50;

    var circleBrick2Top = circleY > 0.34 && circleY < 0.36 && circleX >= -0.45 && circleX <= -0.05;
    var circleBrick2Bottom = circleY > 0.24 && circleY < 0.26 && circleX >= -0.45 && circleX <= -0.05;

    var circleBrick3Top = circleY > 0.34 && circleY < 0.36 && circleX >= 0.05 && circleX <= 0.45;
    var circleBrick3Bottom = circleY > 0.24 && circleY < 0.26 && circleX >= 0.05 && circleX <= 0.45;

    var circleBrick4Top = circleY > 0.34 && circleY < 0.36 && circleX >= 0.50 && circleX <= 0.90;
    var circleBrick4Bottom = circleY > 0.24 && circleY < 0.26 && circleX >= 0.50 && circleX <= 0.90;

    //Row 2
    var circleBrick5Top = circleY > 0.39 && circleY < 0.41 && circleX >= -0.90 && circleX <= -0.50;
    var circleBrick5Bottom = circleY > 0.49 && circleY < 0.51 && circleX >= -0.90 && circleX <= -0.50;

    var circleBrick6Top = circleY > 0.39 && circleY < 0.41 && circleX >= -0.45 && circleX <= -0.05;
    var circleBrick6Bottom = circleY > 0.49 && circleY < 0.51 && circleX >= -0.45 && circleX <= -0.05;

    var circleBrick7Top = circleY > 0.39 && circleY < 0.41 && circleX >= 0.05 && circleX <= 0.45;
    var circleBrick7Bottom = circleY > 0.49 && circleY < 0.51 && circleX >= 0.05 && circleX <= 0.45;

    var circleBrick8Top = circleY > 0.39 && circleY < 0.41 && circleX >= 0.50 && circleX <= 0.90;
    var circleBrick8Bottom = circleY > 0.49 && circleY < 0.51 && circleX >= 0.50 && circleX <= 0.90;

    //Row 3
    var circleBrick9Top = circleY > 0.54 && circleY < 0.56 && circleX >= -0.90 && circleX <= -0.50;
    var circleBrick9Bottom = circleY > 0.64 && circleY < 0.66 && circleX >= -0.90 && circleX <= -0.50;

    var circleBrick10Top = circleY > 0.54 && circleY < 0.56 && circleX >= -0.45 && circleX <= -0.05;
    var circleBrick10Bottom = circleY > 0.64 && circleY < 0.66 && circleX >= -0.45 && circleX <= -0.05;

    var circleBrick11Top = circleY > 0.54 && circleY < 0.56 && circleX >= 0.05 && circleX <= 0.45;
    var circleBrick11Bottom = circleY > 0.64 && circleY < 0.66 && circleX >= 0.05 && circleX <= 0.45;

    var circleBrick12Top = circleY > 0.54 && circleY < 0.56 && circleX >= 0.50 && circleX <= 0.90;
    var circleBrick12Bottom = circleY > 0.64 && circleY < 0.66 && circleX >= 0.50 && circleX <= 0.90;

    if (circleHitRight) {
        circleUp = true;
        circleRight = true;
    }
    if (circleHitCenter) {
        circleUp = true;
        circleCenter = true;
    }
    if (circleHitLeft) {
        circleUp = true;
        circleLeft = true;
    }

    if (!brick1) {
        circleBrick1Top = false;
        circleBrick1Bottom = false;
    }
    if (!brick2) {
        circleBrick2Top = false;
        circleBrick2Bottom = false;
    }
    if (!brick3) {
        circleBrick3Top = false;
        circleBrick3Bottom = false;
    }
    if (!brick4) {
        circleBrick4Top = false;
        circleBrick4Bottom = false;
    }
    if (!brick5) {
        circleBrick5Top = false;
        circleBrick5Bottom = false;
    }
    if (!brick6) {
        circleBrick6Top = false;
        circleBrick6Bottom = false;
    }
    if (!brick7) {
        circleBrick7Top = false;
        circleBrick7Bottom = false;
    }
    if (!brick8) {
        circleBrick8Top = false;
        circleBrick8Bottom = false;
    }
    if (!brick9) {
        circleBrick9Top = false;
        circleBrick9Bottom = false;
    }
    if (!brick10) {
        circleBrick10Top = false;
        circleBrick10Bottom = false;
    }
    if (!brick11) {
        circleBrick11Top = false;
        circleBrick11Bottom = false;
    }
    if (!brick12) {
        circleBrick12Top = false;
        circleBrick12Bottom = false;
    }

    if (hitBottom) {
        winStatus = "Lose!";
    }

    if (hitTop) {
        Top = true;
        circleUp = false;
    }
    if (hitLeftSide) {
        sideLeft = true;
        circleUp = false;
    }
    if (hitRightSide) {
        sideRight = true;
        circleUp = false;
    }

    if (circleUp) {
        if (circleRight) {
            circleY += .0100;
            circleX += .0035;
            circleCenter = false;
            circleLeft = false;
        }
        if (circleCenter) {
            circleY += .0100;
            circleRight = false;
            circleLeft = false;
        }
        if (circleLeft) {
            circleY += .0100;
            circleX -= .0035;
            circleCenter = false;
            circleRight = false;
        }
        Top = false;
        sideLeft = false;
        sideRight = false;
    }
    else {
        if (Top) {
            circleY -= .0100;
            sideLeft = false;
            sideRight = false;
        }
        else if (sideLeft) {
            circleY -= .0100;
            circleX += .0035;
            console.log("left");
            Top = false;
            sideRight = false;
        }
        else if (sideRight) {
            circleY -= .0100;
            circleX -= .0035;
            console.log("right");
            Top = false;
            sideLeft = false;
        }
        else {
            circleY -= .0100;
        }
        circleRight = false;
        circleLeft = false;
        circleCenter = false;
    }

    if (circleBrick1Top || circleBrick1Bottom) {
        brick1 = false;
    }
    if (circleBrick2Top || circleBrick2Bottom) {
        brick2 = false;
    }
    if (circleBrick3Top || circleBrick3Bottom) {
        brick3 = false;
    }
    if (circleBrick4Top || circleBrick4Bottom) {
        brick4 = false;
    }
    if (circleBrick5Top || circleBrick5Bottom) {
        brick5 = false;
    }
    if (circleBrick6Top || circleBrick6Bottom) {
        brick6 = false;
    }
    if (circleBrick7Top || circleBrick7Bottom) {
        brick7 = false;
    }
    if (circleBrick8Top || circleBrick8Bottom) {
        brick8 = false;
    }
    if (circleBrick9Top || circleBrick9Bottom) {
        brick9 = false;
    }
    if (circleBrick10Top || circleBrick10Bottom) {
        brick10 = false;
    }
    if (circleBrick11Top || circleBrick11Bottom) {
        brick11 = false;
    }
    if (circleBrick12Top || circleBrick12Bottom) {
        brick12 = false;
    }

    gl.useProgram(myShaderProgramRect1);
    var rectXLocation = gl.getUniformLocation(myShaderProgramRect1, "rectX");
    gl.uniform1f(rectXLocation, rectX);
    drawRectangle();

    gl.useProgram(myShaderProgramCr);
    drawCircle(circleX, circleY);

    if (brick1) {
        gl.useProgram(myShaderProgramRect2);
        drawBrick1();
    }

    if (brick2) {
        gl.useProgram(myShaderProgramRect2);
        drawBrick2();
    }

    if (brick3) {
        gl.useProgram(myShaderProgramRect2);
        drawBrick3();
    }

    if (brick4) {
        gl.useProgram(myShaderProgramRect2);
        drawBrick4();
    }

    if (brick5) {
        gl.useProgram(myShaderProgramRect3);
        drawBrick5();
    }

    if (brick6) {
        gl.useProgram(myShaderProgramRect3);
        drawBrick6();
    }

    if (brick7) {
        gl.useProgram(myShaderProgramRect3);
        drawBrick7();
    }

    if (brick8) {
        gl.useProgram(myShaderProgramRect3);
        drawBrick8();
    }

    if (brick9) {
        gl.useProgram(myShaderProgramRect4);
        drawBrick9();
    }

    if (brick10) {
        gl.useProgram(myShaderProgramRect4);
        drawBrick10();
    }

    if (brick11) {
        gl.useProgram(myShaderProgramRect4);
        drawBrick11();
    }

    if (brick12) {
        gl.useProgram(myShaderProgramRect4);
        drawBrick12();
    }
    if (!brick1 && !brick2 && !brick3 && !brick4 && !brick5 && !brick6 && !brick7 && !brick8 && !brick9 && !brick10 && !brick11 && !brick12) {
        winStatus = "Win!";
    }

    checkWin(winStatus);

    var winResult = document.getElementById("win-result");
    winResult.textContent = winStatus;

    var displayP = printPoints(Points, brick1, brick2, brick3, brick4, brick5, brick6, brick7, brick8, brick9, brick10, brick11, brick12);
    var pointsResult = document.getElementById("points-result");
    Points = displayP; // Update Points with the returned value
    pointsResult.textContent = Points; // Update the displayed Points

    // Request the next frame
    requestAnimationFrame(render);
}