import style from "./MainPage.module.css"
import {useState} from "react";
import {UnmarshalJson} from "../../../wailsjs/go/backend/App";


const MainPage = () => {
    const [rawJson, setRawJson] = useState("")
    const [resultJson, setResultJson] = useState("")
    return (
        <>
            <div className={style.title}>Lucky Log</div>
            <div className={style.container}>
                <textarea placeholder={"请输入要美化的JSON"}
                       value={rawJson}
                       onChange={(e) => {setRawJson(e.target.value)}}></textarea>
                <button className={style.btn}
                        onClick={
                            () => {
                                UnmarshalJson(rawJson).then((result) => {
                                    setResultJson(result.toString())
                                })
                            }
                        }
                >开始美化</button>
                <textarea placeholder={"这里将会输出美化后的结果"}
                       value={resultJson}
                       onChange={(e)=>{setResultJson(e.target.value)}}></textarea>
            </div>
        </>
    )
}

export default MainPage