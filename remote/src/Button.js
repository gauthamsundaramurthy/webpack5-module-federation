import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { setColor } from "hostApp/store";

const Button = (props) => {
    const { backgroundColor } = props;

    const textColor = useSelector((state) => state.color.value);
    const dispatch = useDispatch();

    return (
        <>
            <button style={{ padding: "10px", background: backgroundColor, color: textColor }}>
                Remote button
            </button>
            <button onClick={() => dispatch(setColor("black"))}>
                Change Color
            </button>
        </>
    );
}

export default Button;