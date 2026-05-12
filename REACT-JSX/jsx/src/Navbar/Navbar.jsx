import PropTypes from 'prop-types';

function Navbar(props) {
  return (
    <div className="Card">
      <img src={props.image} alt="" className="image" />
      <h2 className="stack">{props.name}</h2>
      <h2>{props.price}</h2>        
      <p className="para">HTML COURSE ARE STRUCTURE</p>
    </div>
  );
}


export default Navbar;