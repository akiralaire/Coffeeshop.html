body {
    font-family: 'Poppins', sans-serif;
    margin: 0;
    padding: 0;
    background-color: #f5f5dc; /* Soft cream */
    color: #5d4e37; /* Vintage brown */
    line-height: 1.6;
}

.landing-container {
    /* Vintage coffee shop background image */
    background-image: url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200');
    background-size: cover;
    background-position: center;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
}

.landing-content h1 {
    font-family: 'Dancing Script', cursive;
    font-size: 3rem;
    color: #fff;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.landing-content p {
    font-size: 1.2rem;
    color: #fff;
    margin-bottom: 20px;
}

#enter-dashboard {
    background-color: #8b4513; /* Saddle brown */
    color: #fff;
    border: none;
    padding: 10px 20px;
    border-radius: 20px;
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.3s;
}

#enter-dashboard:hover {
    background-color: #a0522d;
}

header {
    background-color: #d2b48c; /* Tan */
    padding: 20px;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

header h1 {
    font-family: 'Dancing Script', cursive;
    margin: 0;
}

#back-to-landing {
    background-color: #8b4513;
    color: #fff;
    border: none;
    padding: 5px 10px;
    border-radius: 10px;
    cursor: pointer;
}

.menu-container {
    max-width: 1200px;
    margin: 20px auto;
    padding: 20px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
}

.coffee-item {
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    padding: 20px;
    margin: 10px;
    width: 300px;
    text-align: center;
}

.coffee-item img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 10px;
}

.options {
    margin: 10px 0;
}

.quantity {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 10px 0;
}

.qty-btn {
    background-color: #d2b48c;
    border: none;
    padding: 5px 10px;
    cursor: pointer;
    border-radius: 5px;
}

.add-to-cart {
    background-color: #8b4513;
    color: #fff;
    border: none;
    padding: 10px;
    border-radius: 10px;
    cursor: pointer;
    width: 100%;
}

.cart-container {
    max-width: 800px;
    margin: 20px auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.payment {
    margin-top: 20px;
}

#checkout {
    background-color: #228b22; /* Forest green */
    color: #fff;
    border: none;
    padding: 10px 20px;
    border-radius: 10px;
    cursor: pointer;
}

#receipt {
    max-width: 600px;
    margin: 20px auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 15px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    text-align: center;
}

.hidden {
    display: none;
}

footer {
    background-color: #d2b48c;
    text-align: center;
    padding: 20px;
    margin-top: 20px;
}
