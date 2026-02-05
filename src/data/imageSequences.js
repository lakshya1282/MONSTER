// Image sequence paths
// "product image 2" folder → Same_we_have_202602050057_oh9p1_xxx.jpg
// "product images 1" folder → I_want_the_202602050053_24gj5_xxx.jpg

const generateSequence = (basePath, prefix, count, extension = "jpg") => {
    return Array.from({ length: count }, (_, i) => {
        const paddedIndex = i.toString().padStart(3, "0");
        return `${basePath}/${prefix}${paddedIndex}.${extension}`;
    });
};

// FIRST scroll sequence (after hero) - uses "product images 1" folder
export const greenSequence = generateSequence(
    "/product images 1",
    "I_want_the_202602050053_24gj5_",
    80
);

// SECOND scroll sequence (further down) - uses "product image 2" folder
export const ultraSequence = generateSequence(
    "/product image 2",
    "Same_we_have_202602050057_oh9p1_",
    80
);
