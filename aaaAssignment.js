
Fill in the Gaps (Intermediate)
1. Greeting fallback

function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = ""____;
// Act
const result = greet(name)____;
// Assert
expect(result).toBe("Guest"____);
});

2. Boolean toggle

function toggle(value) {
return !value;
}

JavaScript

JavaScript
test('toggles boolean value', () => {
// Arrange
const input = _true___;
// Act
const result = toggle(value)____;
// Assert
expect(result).toBe(_false___);
});

3. Add item to array

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = _[1,2,3]___;
// Act
const result = addItem(arr,5)___;
// Assert
expect(result).toEqual([1,2,3,5]____);
});

4. Remove item from array

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = ["a","b","c","d"]____;

JavaScript

JavaScript
// Act
const result = _removeItem(arr,"b")___;
// Assert
expect(result).toEqual(_["a","c","d"]___);
});

5. Check password length

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = _"nameless"___;
// Act
const result = _isValidPassword(password)___;
// Assert
expect(result).toBe(_true___);
});


Stage 3: Real QA Thinking (Create Your Own Tests)
Write at least 5 test cases for each function using the AAA pattern.
Include: Positive, Negative, Boundary, and Edge cases.

function isValidPassword(password) {
return password.length >= 6;
}
test("returns true  for valid password length",()=>{
//arrange
const password="karaoke";
JavaScript

JavaScript
//Act
const  result=isValidpassword(password);
//Assert

expect(result).toBe(true);});

function containsWord(sentence, word) {
return sentence.includes(word);
}
test("checks if sentence contains word",()=>{
//arrange

const sentence="I am  well";

//Act

const result=containsWord(sentence,"well");

//Assert

expect(result).toBe(true);});




	
function addItem(arr, item) {
arr.push(item);
return arr;
}
test("adds item to array",()=>{
//Arrange

const arr=[3,4,5];

//Act

const result=addItem(arr,17);

//Assert

expect(result).toBe([3,4,5,17];});

function isValidPassword(password) {
return password.length >= 6;
}
test("returns false  for invalid password length",()=>{
//arrange
const password="karen";
JavaScript

JavaScript
//Act
const  result=isValidpassword(password);
//Assert

expect(result).toBe(false);});

function containsWord(sentence, word) {
return sentence.includes(word);
}
test("checks if sentence contains word",()=>{
//arrange

const sentence="I am  well";

//Act

const result=containsWord(sentence,"won");

//Assert

expect(result).toBe(false);});





function addItem(arr, item) {
arr.push(item);
return arr;
}
test("adds item to array",()=>{
//Arrange

const arr=[3,4,5];

//Act

const result=addItem(arr,3);

//Assert

expect(result).toBe([3,4,5,3];});



function isValidPassword(password) {
return password.length >= 6;
}
test("returns true  for valid paassword length",()=>{
//arrange
const password="karaoe";
JavaScript

JavaScript
//Act
const  result=isValidpassword(password);
//Assert

expect(result).toBe(true);});

function containsWord(sentence, word) {
return sentence.includes(word);
}
test("checks if sentence contains word",()=>{
//arrange

const sentence="I am  well";

//Act

const result=containsWord(sentence,"WELL");

//Assert

expect(result).toBe(false);});





function addItem(arr, item) {
arr.push(item);
return arr;
}
test("adds item to array",()=>{
//Arrange

const arr=[];

//Act

const result=addItem(arr,"cat");

//Assert

expect(result).toBe(["cat"];});

function isValidPassword(password) {
return password.length >= 6;
}
test("returns true  for valid paassword length",()=>{
//arrange
const password="";
JavaScript

JavaScript
//Act
const  result=isValidpassword(password);
//Assert

expect(result).toBe(false);});

function containsWord(sentence, word) {
return sentence.includes(word);
}
test("checks if sentence contains word",()=>{
//arrange

const sentence="I am  well";

//Act

const result=containsWord(sentence,"");

//Assert

expect(result).toBe(true);});





function addItem(arr, item) {
arr.push(item);
return arr;
}
test("adds item to array",()=>{
//Arrange

const arr=[3,4,5];

//Act

const result=addItem(arr,null);

//Assert

expect(result).toBe([3,4,5,null];});

function isValidPassword(password) {
return password.length >= 6;
}
test("returns true  for valid paassword length",()=>{
//arrange
const password="abc";
JavaScript

JavaScript
//Act
const  result=isValidpassword(password);
//Assert

expect(result).toBe(false);});

function containsWord(sentence, word) {
return sentence.includes(word);
}
test("checks if sentence contains word",()=>{
//arrange

const sentence="I am  WELL";

//Act

const result=containsWord(sentence,"well");

//Assert

expect(result).toBe(false);});





function addItem(arr, item) {
arr.push(item);
return arr;
}
test("adds item to array",()=>{
//Arrange

const arr=[3,4,5];

//Act

const result=addItem(arr,4676.65476);

//Assert

expect(result).toBe([3,4,5,4676.65476];});
