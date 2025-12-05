#!/bin/bash

BASE_URL="http://localhost:5001/api"
EMAIL="admin@libra.com"
PASSWORD="admin123"

echo "1. Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"$EMAIL\", \"password\": \"$PASSWORD\"}")

# Extract Access Token using node
ACCESS_TOKEN=$(echo $LOGIN_RESPONSE | node -e "const fs = require('fs'); try { console.log(JSON.parse(fs.readFileSync(0, 'utf-8')).tokens.access.token); } catch(e) { console.log(''); }")

if [ -z "$ACCESS_TOKEN" ]; then
  echo "Login Failed! Response: $LOGIN_RESPONSE"
  exit 1
fi
echo "Login Successful. Token: ${ACCESS_TOKEN:0:10}..."

echo -e "\n2. Creating Book..."
BOOK_RESPONSE=$(curl -s -X POST "$BASE_URL/books" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Curl Test Book 5",
    "authors": ["Curl Author"],
    "isbn": "555555",
    "category": "Technology",
    "totalCopies": 5,
    "coverUrl": "http://example.com/cover.jpg"
  }')
echo "Response: $BOOK_RESPONSE"
BOOK_ID=$(echo $BOOK_RESPONSE | node -e "const fs = require('fs'); try { const data = JSON.parse(fs.readFileSync(0, 'utf-8')); console.log(data.id || data._id); } catch(e) { console.log(''); }")

if [ -z "$BOOK_ID" ]; then
  echo "Create Book Failed!"
  exit 1
fi
echo "Book Created. ID: $BOOK_ID"

echo -e "\n3. Listing Books..."
curl -s -X GET "$BASE_URL/books" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | grep "Curl Test Book 5" > /dev/null
if [ $? -eq 0 ]; then
  echo "Book found in list."
else
  echo "Book NOT found in list."
fi

echo -e "\n4. Updating Book..."
UPDATE_RESPONSE=$(curl -s -X PUT "$BASE_URL/books/$BOOK_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Curl Book 5",
    "authors": ["Curl Author"],
    "isbn": "555555",
    "category": "Technology",
    "totalCopies": 5,
    "coverUrl": "http://example.com/cover.jpg"
  }')
echo "Response: $UPDATE_RESPONSE"

echo -e "\n5. Creating Member..."
MEMBER_RESPONSE=$(curl -s -X POST "$BASE_URL/members" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Curl Member 5",
    "email": "curl5@member.com",
    "role": "Student"
  }')
echo "Response: $MEMBER_RESPONSE"
MEMBER_ID=$(echo $MEMBER_RESPONSE | node -e "const fs = require('fs'); try { const data = JSON.parse(fs.readFileSync(0, 'utf-8')); console.log(data.id || data._id); } catch(e) { console.log(''); }")

if [ -z "$MEMBER_ID" ]; then
    echo "Create Member Failed!"
    exit 1
fi
echo "Member Created. ID: $MEMBER_ID"

echo -e "\n6. Listing Members..."
curl -s -X GET "$BASE_URL/members" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | grep "Curl Member 5" > /dev/null
if [ $? -eq 0 ]; then
  echo "Member found in list."
else
  echo "Member NOT found in list."
fi

echo -e "\n7. Deleting Book..."
curl -s -X DELETE "$BASE_URL/books/$BOOK_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
echo "Book Deleted."

echo -e "\n8. Deleting Member..."
curl -s -X DELETE "$BASE_URL/members/$MEMBER_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
echo "Member Deleted."

echo -e "\nVerification Complete!"
