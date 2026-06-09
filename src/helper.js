export function generateCaption(caption) {
    return caption.replace(/\.jpeg|\.jpg|\.png|\.gif/, '')
        .split(/[\s\-_]/)
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(' ');
}

export function getId(){
    return Math.floor(Math.random()*1000)+1;
}