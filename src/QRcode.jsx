import { func } from "prop-types";
import { useState } from "react"

const QRcode = () => {
 
  const [img , setImg] = useState("");
  const [loading , setLoad ] = useState(false);
  const [QRdata , setQRdata] = useState("")
  const [QRsize , setsize] = useState("")
 
  async function genareateQR(){
    setLoad(true);
    try{
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${QRsize}x${QRsize}&data=${encodeURIComponent(QRdata)}`;
      setImg(url)
    }
    catch(err){
      console.error("Error" , err);
    }
    finally{
      setLoad(false);
    }
  }

  function downloadQR(){
    fetch(img)
    .then((response) => response.blob())
  
    .then((blog) =>{
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blog);
        link.download = "qrcode.png";
      document.body.append(link);
      link.click();
      document.body.removeChild(link);
    })
    .catch((err)=>{
      console.error("error :" , err);
    });
  }
  return (
    <div className="container">
      <h1>QR CODE GENARATER</h1>
      {loading && <h4>Genarating QR Code....</h4>}
      {img && <img src={img} alt="" className="QR-img" />}
    <div>
        <label htmlFor="dataInput" className="input-label">Data For QR code : </label>
         <input type="text" value={QRdata} disabled={loading} id="dataInput" placeholder="Enter data for QR code" onChange={(e)=> setQRdata(e.target.value)}/>
        <label htmlFor="sizeInput" className="input-label">Image size (e.g., 150) </label>
         <input type="text"  id="sizeInput"   value={QRsize} placeholder="Enter image size" onChange={(e)=> setsize(e.target.value)}/>
         <button className="genarate-btn" onClick={genareateQR}>Genarate QR Code</button>
         <button className="download-btn" onClick={downloadQR}>Download QR code</button>
      </div>
      <p>Designed by Ragul S</p>
    </div>
  )
}

export default QRcode
