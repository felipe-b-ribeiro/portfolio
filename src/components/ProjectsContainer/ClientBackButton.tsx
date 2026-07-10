'use client'
import { FaArrowLeft } from "react-icons/fa";

const ClientBackButton = () => {
  return (
    <button type="button" onClick={() => history.back()}>
        <FaArrowLeft color="#29B50D" size={30}/>
    </button>
  )
}

export default ClientBackButton