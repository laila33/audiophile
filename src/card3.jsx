export default function Card3() {
  return (
    <div className="d-flex align-content-center justify-content-center  col-12 mt-5">
      <img
        className=" d-flex align-items-center justify-content-center col-9 position-relative "
        src="src\assets\Bitmap (1).png"
        alt=""
      />

      <div className="position-absolute"
      style={{
        margin:'10rem',
        marginLeft:'-30rem'
      }}
      > 
        <h4>ZX7 SPEAKER</h4>
        <button className="btn btn-outline-dark mt-3 "
        style={{ backgroundColor:'transparent'}}
        >SEE PRODUCT </button>
      </div>
    </div>
  );
}
