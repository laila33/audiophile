export default function Hero() {
  return (
    <>
      <div
        className="mt-5 d-flex  align-items-center "
        style={{ width: "80%", height: "1px", background: "#FFFFFF",  margin: "0 auto" }}
      ></div>
      <div className=" d-flex  align-items-center justify-content-around mt-5">
        <div className="d-flex flex-column ">
          <p className="newProduct">NEW PRODUCT</p>
          <div id="Experience">
            <h1>XX99 Mark II Headpho</h1>
          </div>
          <div id="Experience2" className="mt-3">
            <p >
              Experience natural, lifelike audio and exceptional build quality
              made for the passionate music enthusiast.
            </p>
          </div>
          <button className="btn mt-3 ">See Product</button>
        </div>
        <div>
          <img id="img1" src="src\assets\Bitmap.png" alt="" />
        </div>
      </div>
    </>
  );
}
