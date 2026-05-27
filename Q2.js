/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {

    let map = {};

    for(let i = 0; i < nums.length; i++) {
        let needed = target - nums[i];


        console.log([map[needed], i], map[needed] !== undefined)

        if(map[needed] !== undefined) {
            return [map[needed], i];
        }
        // Store current number with index
        map[nums[i]] = i;
    }
};

console.log(twoSum([3,2,4], 6));