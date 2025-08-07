var commonChars = function(words) {
    if (words.length === 0) {
        return [];
    }

    // Initialize a frequency map for the first word
    let commonFreq = new Array(26).fill(0);
    for (let char of words[0]) {
        commonFreq[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
    }

    // Iterate through the remaining words
    for (let i = 1; i < words.length; i++) {
        let currentFreq = new Array(26).fill(0);
        for (let char of words[i]) {
            currentFreq[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }

        // Update commonFreq with the minimum frequency for each character
        for (let j = 0; j < 26; j++) {
            commonFreq[j] = Math.min(commonFreq[j], currentFreq[j]);
        }
    }

    // Construct the result array from commonFreq
    let result = [];
    for (let i = 0; i < 26; i++) {
        let char = String.fromCharCode('a'.charCodeAt(0) + i);
        while (commonFreq[i] > 0) {
            result.push(char);
            commonFreq[i]--;
        }
    }

    return result;
};
// var commonChars = function(words) {
//     let w1=[];
//     let w2=[];
//     let w3=[];
//     let out=new List();
//     for(let i=0;i<w1.length();i++){
//           w1=words[i].substring();

//     for(let j=i+1;i<w2[i].length();j++){
//           w2=words[j].substring();
    
//     for(let k=j+1;i<w3[j].length();k++){
//         w3 =words[k].substring();
//         if(w1[i]===w2[j] || w2[j]=== w3[k] || w3[k]===w1[i]){
//             out=Math.max(w[i],w2[j],w3[k]);
//     }
//     else out=null; 
//     }}return out;}
// };
// //var count = function(word) {
// //     const frequency = Array(26).fill(0);
// //     for (let char of word) {
// //         frequency[char.charCodeAt(0) - 'a'.charCodeAt(0)]++;
// //     }
// //     return frequency;
// // }

// // var intersection = function(freq1, freq2) {
// //     return freq1.map((f1, idx) => Math.min(f1, freq2[idx]));
// // }

// // var commonChars = function(words) {
// //     let last = count(words[0]);
// //     for (let i = 1; i < words.length; i++) {
// //         last = intersection(last, count(words[i]));
// //     }
    
// //     const result = [];
// //     for (let i = 0; i < 26; i++) {
// //         while (last[i] > 0) {
// //             result.push(String.fromCharCode(i + 'a'.charCodeAt(0)));
// //             last[i]--;
// //         }
// //     }
    
// //     return result;
//     // let out=[];
//     // for(let i=0;i<words.size();i++){
//     //     for(let j=0;j<words[i-1].size();j--){
//     //         if(words[i]  && words[j]==null)return ;
//     //         else if(words[j]>words[i]){
//     //             out=Math.max(words.substring(i+1),words.substring(j));
//     //         }else out='';
//     //         }
//     //     }return out;
