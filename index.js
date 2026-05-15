function findNumberInArray(num, arr) {
    const index = arr.indexOf(num);

    if (index !== -1) {
      return `[${num}], ${index}`;
    } else {
      return `[${num}], не найдено в массиве`;
    }
  }

  const myArray = [4, 8, 12, 99, 3, 7, 15, 22]; 
  
  const result = findNumberInArray(15, myArray);
  console.log(result); 