



// 1. Har bir so'zni katta harf bilan yozish

function capitalizeWords(str) {
  let words = str.split(" ");
  let capitalized = words.map(function(word) {
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  });
  return capitalized.join(" ");
}

console.log(capitalizeWords("salom dunyo")); 





// ------------------------------------------------------------------------------------




// 2. Massivdagi har bir ismni katta harfga o'tkazing

function toUpperNames(names) {
    return names.map(function(name) {
        return name.toUpperCase();
    });
}
console.log(toUpperNames(["ali", "vali", "hasan"])); 




// ------------------------------------------------------------------------------------



// 3. Massivda nechta musbat son borligini toping

function countPositive(numbers) {
  numbers = numbers.filter((positive) => {
    return positive > 0;


  });
  return numbers.length;
}

console.log(countPositive([1, -3, 4, 0, 6]));




// ------------------------------------------------------------------------------------




// 4. Stringdagi bo‘sh joylarni olib tashlang

function removeSpaces(str) {
  str = str.trim();
  str = str.replaceAll(" ", "");
  return str;

}
console.log(removeSpaces("  salom   dunyo  "));




// ------------------------------------------------------------------------------------



// 5. Berilgan sonlar orasidan biror juft son bor-yo'qligini tekshiring

function hasEvenNumber(arr) {
  arr = arr.some((even) => {
    return even % 2 == 0;
  });
  return arr;
}
console.log(hasEvenNumber([1, 3, 5, 8]));





// ------------------------------------------------------------------------------------



// 6. Massivdagi 0 qiymatli elementlarni olib tashlang


function removeZeros(arr) {
  arr = arr.filter((newArr) => {
    return newArr !== 0;
  });
  return arr
}
console.log(removeZeros([0, 1, 2, 0, 3]));



// ------------------------------------------------------------------------------------





// 7. Har bir so'zni teskari qilib qaytaring

function reverseWords(str) {
  let a = str.split(" ");
  a = a.map((reversed) => {
    return reversed.split("").reverse().join("");
  });

  return a.join(" ");


}
console.log(reverseWords("salom dunyo"));





// ------------------------------------------------------------------------------------



// 8. Faqat 3 harfli so'zlarni qoldiring

function threeLetterWords(words) {
  word = words.filter((threeLength) => {
    return threeLength.length == 3;
  });
  return word;
}
console.log(threeLetterWords(["sal", "olma", "kr", "bor"]));




// ------------------------------------------------------------------------------------




// 9. Massivdagi sonlarni 2 ga ko'paytiring

function doubleNumbers(numbers) {
  nums = numbers.map((multiNum) => {
    return multiNum * 2;
  });
  return nums;
}
console.log(doubleNumbers([1, 2, 3]));




// ------------------------------------------------------------------------------------




// 10. Matndagi har bir harfni alohida massivga oling

function splitChars(str) {
  str = str.split("");
  return str;

}
console.log(splitChars("hello")); // ['h','e','l','l','o']





// ------------------------------------------------------------------------------------





// 11. Massivdagi butun sonlarni saqlang

function onlyIntegers(arr) {
  arr = arr.filter((int) => {
    return Number.isInteger(int);
  });
  return arr;
}
console.log(onlyIntegers([1.5, 2, 3.1, 4])); // [2, 4]




// ------------------------------------------------------------------------------------





// 12. Massivdagi har bir elementga uning indexini qo'shing

function addIndex(arr) {
  let c = arr.map((addInd, index) => {
    return Number(addInd) + index;
  });
  return c;
}
console.log(addIndex([10, 20, 30])); // [10, 21, 32]






// ------------------------------------------------------------------------------------



// 13. Stringda nechta 'a' harfi borligini sanang

function countA(str) {
  str = str.toLowerCase();
  str = str.split("").filter((z) => {
    return z == 'a'
  });

  return str.length;
}

console.log(countA("Ananas")); // 3



// ------------------------------------------------------------------------------------



// 14. Har bir so'zdan faqat birinchi harfni oling

function getInitials(str) {
  str = str.split(" ");
  str = str.map((word) => {
    return word[0];
  });
  return str.join("");
}
console.log(getInitials("Hello World From JS")); // "HWFJ"




// ------------------------------------------------------------------------------------



// 15. Ichma-ich massivlarni tekislashtiring

function flattenArray(arr) {
  arr = arr.flat();
  return arr;
}
console.log(flattenArray([1, [2, 3], [4, 5]])); // [1,2,3,4,5]



// ------------------------------------------------------------------------------------





// 16. Faqat harflardan iborat stringlarni ajrating

function onlyWords(arr) {
  arr = arr.filter((text) => {
    return text.match(/^[a-zA-Z]+$/);
  });
  return arr;
}
console.log(onlyWords(["hello", "123", "world!", "JS"])); // ["hello", "JS"]




// ------------------------------------------------------------------------------------






// 17. Stringdagi raqamlarni sonlarga aylantiring

function extractNumbers(str) {
  str = str.split("");
  str = str.filter((numx) => {
    return !isNaN(numx) && numx !== " ";
  });
  str = str.map((nums2) => {
    return Number(nums2);
  });
  return str;
}
console.log(extractNumbers("ab1c3d2")); // [1,3,2]




// ------------------------------------------------------------------------------------



// 18. Har bir soâ€˜zni teskari qilib, oxirgi soâ€˜zni katta harf bilan qaytaring

function specialReverse(str) {
  str = str.split(" ");
  str = str.map((wrd) => {
    return wrd.split("").reverse().join("");
  });
  str[str.length - 1] = str[str.length - 1].toUpperCase();
  return str;
}
console.log(specialReverse("salom dunyo js")); // ['molas', 'oynud', 'SJ']





// ------------------------------------------------------------------------------------



// 19. 2-qavatgacha boâ€˜lgan ichki massivlarni flatten qiling (flatMap bilan)

function flatMapExample(arr) {
  arr = arr.flatMap((word2) => {
    return word2;
  });
  arr = arr.flatMap((word3) => {
    return word3
  })
  return arr;
}
console.log(flatMapExample([1, [2, [3, 4]], 5])); // [1,2,[3,4],5]





// ------------------------------------------------------------------------------------




// 20. Massivda barcha qiymatlar son ekanligini tekshiring


function allNumbers(arr) {
  arr = arr.every((nmbr) => {
    return typeof nmbr === 'number';
  });
  return arr;
}
console.log(allNumbers([1, 2, 3])); // true

