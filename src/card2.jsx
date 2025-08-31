export default function Card2() {
  return (
    <div className="d-flex align-content-center justify-content-center mt-5">
      <div
        className=" d-flex align-content-center justify-content-center col-9"
        style={{ background: "#D87D4A" }}
      >
        <img
          className="mx-5"
          id="img2"
          src="src\assets\image-removebg-preview(38) (1).png"
          alt=""
        />
        <div className="d-flex flex-column col-4 align-content-center justify-content-center mx-5">
          <h1 className="h1andh1">ZX9</h1>
          <h1 className="h1andh1">SPEAKER</h1>
          <div id="divwithP">
            <p>
              Upgrade to premium speakers that are phenomenally built to deliver
              truly remarkable sound.
            </p>
          </div>
          <button className="btn bg-black text-white mt-3"> See Product</button>
        </div>
      </div>
    </div>
  );
}
