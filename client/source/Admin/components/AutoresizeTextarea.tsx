import React, { useEffect, useRef } from 'react';

const AutoresizeTextarea = (props: any) => {
    const textRef = useRef<HTMLTextAreaElement | null>(null);

    useEffect(() => {
        if (textRef && textRef.current) {
            textRef.current.style.height = 'auto';
            textRef.current.style.height = textRef.current.scrollHeight + 2 + 'px';
        }
    }, [props.value]);

    return <textarea ref={textRef} {...props} />;
};

export default AutoresizeTextarea;
