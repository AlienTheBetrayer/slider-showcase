import './PurchasePage.css';

import { useState } from 'react';
import { Header } from "../features/header/components/Header"
import { Footer } from '../features/footer/components/Footer';
import { LinkButton } from '../components/LinkButton';
import { ButtonSelect } from '../features/buttonselect/components/ButtonSelect';
import { Button } from '../components/Button';

import img from '../assets/firstSlider/pic1.jpg';

export const PurchasePage = () => {
    return (
        <div className='page'>
            <Header/>

            <section className='section-purchase'>
                <div className='purchase-card'>
                    <div className='purchase-top'>
                        <LinkButton to='/home' className='button-goback'>⮜</LinkButton>
                        <h2>Checkout</h2>
                    </div>

                    <div className='purchase-content'>
                        <PaymentMethod/>
                        <OrderSummary/>
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    )
}


const PaymentMethod = () => {
    const [selectedIndex, setSelectedIndex] = useState<number>(0);

    const renderPayment = () => {
        switch(selectedIndex) {
            case 0:
                return (
                    <div className='purchase-payment'>
                        <div>
                            <p>Cardholder Name</p>
                            <input type='text'/>
                        </div>
    
                        <div>
                            <p>Card Number</p>
                            <input type='text'/>
                        </div>
    
                        <div className='purchase-payment-table'>
                            <div>
                                <p>Exp. Date</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>CVC</p>
                                <input type='text'/>
                            </div>
                        </div>
                    </div>
                )
            case 1:
                return (
                    <div className='purchase-payment'>
                        <div>
                            <p>Card Number</p>
                            <input type='text'/>
                        </div>
    
                        <div>
                            <p>Password</p>
                            <input type='text'/>
                        </div>
    
                        <div className='purchase-payment-table'>
                            <div>
                                <p>Exp. Date</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>CVC</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>CVV</p>
                                <input type='text'/>
                            </div>
                        </div>
                    </div>
                )
            case 2:
                return (
                    <div className='purchase-payment'>
                        <div>
                            <p>Network</p>
                            <input type='text'/>
                        </div>
    
                        <div className='purchase-payment-table'>
                            <div>
                                <p>Exp. Date</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>CVC</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>CVV</p>
                                <input type='text'/>
                            </div>
                        </div>
    
                        <div className='purchase-payment-table'>
                            <div>
                                <p>Hash</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>Confirm</p>
                                <input type='text'/>
                            </div>
    
                            <div>
                                <p>Code</p>
                                <input type='text'/>
                            </div>
                        </div>
                    </div>
                )
        }
    }

    return (
        <div className='purchase-content-data'>
            <h3>Payment method</h3>
            <div className='purchase-content-data-buttons'>
                <ButtonSelect onSelect={(i) => setSelectedIndex(i)} titles={['Credit Card', 'PayPal', 'Crypto']}/>
            </div>

            { renderPayment() }
        </div>
    )
}

const OrderSummary = () => {
    return (
        <div className='purchase-content-data'>
            <h3>Order Summary</h3>
            <hr/>

            <div className='purchase-content-product'>
                <img src={img} alt='product'/>

                <div className='purchase-content-product-info'>
                    <h3>Slider Library</h3>
                    <p>All features included</p>
                    <div className='purchase-content-product-info-row'>
                        <p>$9.99</p>
                        <p>Quantity: 1</p>
                    </div>
                </div>
            </div>

            <hr/>
            <div className='purchase-content-data-costs-container'>
                <div className='purchase-content-data-costs'>
                    <span>Subtotal</span>
                    <span>$94.00</span>
                </div>
                                            <div className='purchase-content-data-costs'>
                    <span>Tax</span>
                    <span>$6.58</span>
                </div>
                <div className='purchase-content-data-costs'>
                    <span>Shipping</span>
                    <span>$8.00</span>
                </div>
            </div>
            <hr/>

            <div className='purchase-content-data-totalcost'>
                <h3>Total</h3>
                <h3>$108.58</h3>
            </div>
            <Button className='purchase-button'>Purchase</Button>
        </div>
    )
}