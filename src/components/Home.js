import React, { Fragment, useState } from "react";
import Header from './Header';
import OrderModal from './OrderModal';
import InfoModal from './InfoModal';
import './Home.css' ;
import prideimg from './../assets/prideimg.png'
import ingredientsimg from './../assets/ingredientsimg.png'
import heroImg from './../assets/3.jpg'
import Data from "../data";
import Carousel from 'react-bootstrap/Carousel';
import Accordion from 'react-bootstrap/Accordion';
import item1 from './../assets/item1.jpg'
import item2 from './../assets/item2.jpg'
import item3 from './../assets/item3.jpg'

const faqItems = [
    {
        question: "Is Foody bread really baked fresh each day?",
        answer: "Yes! All our breads and pastries are baked fresh every morning on site. We never use day-old bread or frozen dough. Our bakers arrive before dawn to ensure you get the freshest loaves possible, made with organic flour and natural starters.",
    },
    {
        question: "How long does delivery usually take?",
        answer: "Most orders arrive within 25 to 40 minutes depending on your location and peak hours. Once your order is confirmed, our kitchen starts preparing it immediately so it reaches your door hot and fresh.",
    },
    {
        question: "What payment methods do you accept?",
        answer: "You can pay by cash on delivery, credit or debit card, and contactless mobile payments. All online payments are securely processed with no hidden fees.",
    },
    {
        question: "Do you offer vegan, vegetarian, or allergen-friendly options?",
        answer: "Yes! Many of our dishes and breads are plant-based and clearly labeled. Please mention any food allergies or dietary restrictions in the Delivery Instructions field when placing your order.",
    },
    {
        question: "Can I modify or cancel my order after confirming it?",
        answer: "You can modify or cancel your order within 5 minutes of confirmation by calling our support line directly. Once preparation has started, cancellations may no longer be possible.",
    },
    {
        question: "When are you opening a shop near me?",
        answer: "We're expanding quickly! Currently we have locations in downtown and the westside, with two more shops opening in the coming months. Follow us on social media for announcements about new locations and grand opening specials.",
    },
];

const learnMoreArticles = {
    story: {
        title: "Our Story & Culinary Philosophy",
        subtitle: "Authentic flavors crafted with passion and creativity.",
        image: heroImg,
        paragraphs: [
            "At Foody, every dish starts with a simple conviction: great food should be fresh, honest, and memorable. Founded by food lovers who grew tired of rushed, mass-produced meals, our kitchen blends traditional techniques with bold, modern seasoning.",
            "From our signature sandwiches to our comforting classics, every recipe is tested and refined by our chefs to deliver vibrant textures and balanced flavors straight to your door.",
        ],
        highlights: [
            "Freshly prepared to order — never frozen or reheated",
            "Balanced recipes designed for both taste and nutrition",
            "Fast, careful delivery in eco-friendly packaging",
        ],
    },
    pride: {
        title: "Real Food from the Best Ingredients",
        subtitle: "Partnering with local farmers and trusted artisans every day.",
        image: prideimg,
        paragraphs: [
            "Quality starts long before an ingredient reaches our cutting board. We source seasonal vegetables, free-range eggs, and responsibly raised proteins from regional farms we know by name.",
            "By shortening the journey from farm to plate, our produce retains its natural sweetness, crunch, and nutrients — meaning we never have to rely on artificial enhancers or excess salt.",
        ],
        highlights: [
            "100% locally sourced seasonal produce whenever available",
            "Zero artificial preservatives, colorings, or flavor boosters",
            "Daily morning deliveries directly from our partner farms",
        ],
    },
    ingredients: {
        title: "Made From Scratch, With Love & Care",
        subtitle: "Traditional methods meet everyday freshness.",
        image: ingredientsimg,
        paragraphs: [
            "Every loaf of bread is kneaded, proofed, and baked on site each morning using organic flour and natural sourdough starters. Our sauces, dressings, and spice blends are prepared in small batches right in our kitchen.",
            "Taking the time to cook from scratch gives every bite a depth of flavor you simply cannot buy in a jar — from crisp crust to aromatic herbs.",
        ],
        highlights: [
            "Farm-fresh vegetables washed and sliced daily",
            "Artisan bread baked fresh before dawn",
            "Hand-selected whole spices toasted and ground in-house",
        ],
    },
};

const Home = ()=>{
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [activeArticle, setActiveArticle] = useState(null);

    const handleOpenOrder = (item = null) => {
        setSelectedItem(item);
        setShowOrderModal(true);
    };

    const handleCloseOrder = () => {
        setShowOrderModal(false);
    };

    const handleOpenArticle = (key) => {
        setActiveArticle(learnMoreArticles[key] || null);
    };

    const handleCloseArticle = () => {
        setActiveArticle(null);
    };
    
const blogsitem = Data.map((item)=>{
    return(
        <div className="col-md-4" key={item.title}>
        <div className="box">
                <img src={item.img} alt={item.title} />  
                <h5>{item.title}</h5>
                <span>{item.time}</span>
                <h6>{item.price}$</h6>
                
        <button type="button" onClick={() => handleOpenOrder(item)}>
            Order now
        </button>        
        </div>
        
        </div> )
        }
    )

    return(
        <Fragment>
            <Header
                onOrderClick={() => handleOpenOrder(null)}
                onLearnMoreClick={() => handleOpenArticle("story")}
            />
            <OrderModal
                show={showOrderModal}
                onHide={handleCloseOrder}
                selectedItem={selectedItem}
            />
            <InfoModal
                show={Boolean(activeArticle)}
                onHide={handleCloseArticle}
                content={activeArticle}
                onOrderClick={() => handleOpenOrder(null)}
            />
            <section>
            <div className="numbers">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                        <h2>+354356</h2>
                        <h6>VIEWS</h6>
                        </div>
                        <div className="col-md-3">
                        <h2>+14576</h2>
                        <h6>PHOTOS</h6>
                        </div>
                        <div className="col-md-3">
                        <h2>+78980</h2>
                        <h6>CUSTOMERS</h6>
                        </div>
                        <div className="col-md-3">
                        <h2>2657657</h2>
                        <h6>LIKES</h6>
                        </div>
                    </div>
                </div> 
            </div>    
             </section>
            <section>
             <div className="pride">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <img src={prideimg} title='img' alt="Fresh ingredients"></img>
                        </div>
                        <div className="col-md-6">
                            <h2>We pride ourselves on making real food from the best ingredients.</h2>
                            <p>Every dish we prepare starts with locally sourced, organic produce and high-quality proteins. 
                            Our chefs work daily with farmers and artisans to bring you the freshest flavors, ensuring 
                            that each bite is packed with nutrition and taste. From our kitchen to your table, we never compromise on quality.</p>
                            <button type="button" onClick={() => handleOpenArticle("pride")}>
                              Learn more
                            </button>
                        </div>
                    </div>
                </div> 
            </div>
            </section>
            <section>
             <div className="ingredients">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <h2>We make everything from scratch with love and care.</h2>
                            <p>Our process is simple: start with whole, natural ingredients and prepare them using traditional methods. 
                            No shortcuts, no artificial additives — just honest cooking that brings out the best in every ingredient. 
                            Come taste the difference that real food makes.</p>
                            <ul>
                                <li>Farm-fresh vegetables daily</li>
                                <li>Artisan bread baked on site</li>
                                <li>Hand-selected spices and herbs</li>
                            </ul>
                            
                            <button type="button" onClick={() => handleOpenArticle("ingredients")}>
                              Learn more
                            </button>
                        </div>
                        <div className="col-md-6">
                            <img src={ingredientsimg} title='img' alt="Fresh ingredients" />
                        </div>
                    </div>
                </div> 
            </div>
            </section>
          
            <section>
            <div className="paralex">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                        <h1>When a man's stomach is full it makes no<br /> difference whether he is rich or poor.</h1>
                        <p>Good food brings people together, creating moments of joy and connection that transcend status or wealth. 
                            At Foody, we believe everyone deserves access to delicious, nourishing meals prepared with passion and integrity. 
                            Join us in celebrating the simple pleasure of eating well.</p>
                        </div>
                        <a href='#story'>Watch Our Story</a>  
            
                 </div>        
             </div>  
             </div>     
            </section>
            <section>
            <div className="blogs">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                        <h1>Explore Our Foods</h1>
                        <p>Discover our signature dishes, each crafted to bring you a unique taste experience. 
                        From hearty breakfasts to satisfying dinners, our menu features seasonal favorites and timeless classics. 
                        Whether you're craving something savory or sweet, we have something to delight every palate. 
                        Browse our selection and find your new favorite meal today.</p>
                        </div>   
                 </div>   
                 <div className="row">
                  {blogsitem}
                </div>     
             </div>  
             </div>     
            </section>
            <section>
            <div  className="slider">
            <div className="row">
                        <div className="col-md-12 col-lg-12">
                            <h2>Testimonials</h2>
                        </div>
            </div>               
            <div className="container">
                    <div className="row">
                        <div className="col-md-12 col-lg-12">
                        <Carousel>
                <Carousel.Item>
               
                <img src={item1} alt="Customer review"/>
                    <Carousel.Caption>
                 
                    <p>"The food here is absolutely incredible! Fresh, flavorful, and made with real ingredients. 
                        I've become a regular customer and bring all my friends here."</p>
                        <span>Simab Dave - Web Designer</span>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={item2} alt="Customer review"/>

                    <Carousel.Caption>
                    
                    <p>"Finally a place that cares about what goes into their food. 
                        The quality is unmatched and the service is always friendly. Highly recommended!"</p>
                        <span>Michael Chen - Food Blogger</span>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                <img src={item3} alt="Customer review"/>

                    <Carousel.Caption>
                    <p>"Best meals I've had in years. You can really taste the difference when ingredients are fresh and 
                        prepared with care. Can't wait to come back!"</p>
                        <span>Sarah Johnson - Chef</span>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>
                        </div>
                        </div>
                        </div>
            </div> 
            </section>
            <section id="faq" className="faq">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <h2>Frequently Asked Questions</h2>
                            <p className="faq-subtitle">
                                Everything you need to know about our ingredients, delivery times, and orders.
                            </p>
                        </div>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <Accordion defaultActiveKey="0" className="faq-accordion">
                                {faqItems.map((item, index) => (
                                    <Accordion.Item eventKey={String(index)} key={item.question}>
                                        <Accordion.Header>
                                            <span className="faq-marker">~</span>
                                            {item.question}
                                        </Accordion.Header>
                                        <Accordion.Body>{item.answer}</Accordion.Body>
                                    </Accordion.Item>
                                ))}
                            </Accordion>
                        </div>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="faq-cta">
                                <div>
                                    <h4>Still have a question?</h4>
                                    <p>Call us at <a href="tel:0123456789">0123456789</a> or place your order right away.</p>
                                </div>
                                <button type="button" onClick={() => handleOpenOrder(null)}>
                                    Order now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



        </Fragment>
       
    )
}

export default Home;