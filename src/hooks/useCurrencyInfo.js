import React from "react";
import { use } from "react";
import { useState } from "react";
import { useEffect } from "react";

function useCurrencyInfo(currency) {

    const [data, setData] = useState({})

    useEffect(() => {
        fetch(`https://open.er-api.com/v6/latest/usd`)
            .then((res) => res.json())
            .then((res) => {
                // console.log(res.rates)
                setData(res.rates)
            });
    }, [currency])
    // console.log(data);
    return data

}

export default useCurrencyInfo;
