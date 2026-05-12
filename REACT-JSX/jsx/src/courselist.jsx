import Navbar from './Navbar/Navbar'
import Waterpotter from './assets/Water_potter.jpg'
import PotterImage from './assets/Potter.jpg'

function CourseList() {

    const course = [
        {
            name: "React JS",
            price: "₹1200",
            image: Waterpotter
        },
        {
            name: "Angular",
            price: "₹1500",
            image: PotterImage
        }
        ,{
            name:"GO",
            price:"₹1500",
            image:PotterImage
        }
    ]

    const courselist1 = course.map((list, index) => (
        <Navbar 
            key={index}
            name={list.name}       
            price={list.price} 
            image={list.image}
        />

    ))

    return (
        <>
            {courselist1}
        </>
    );
}

export default CourseList;