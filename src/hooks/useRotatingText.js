import { useEffect, useState } from "react";

export default function useRotatingText(words, interval = 3000) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, interval);

        return () => clearInterval(timer);
    }, [words, interval]);

    return words[index];
}