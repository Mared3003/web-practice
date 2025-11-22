function findMax(nums) {
    let max = nums[0]
    nums.forEach(
        element => {
            if (element > max) max = element
        }
    );
    return max
}
console.log(findMax([1, 2, 3, 4, 3, 7]))