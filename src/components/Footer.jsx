export default function Footer() { 
  return ( 
    <footer className="bg-gray-900 text-gray-200 "> 
      {/* Top */} 
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 
md:grid-cols-4 gap-8"> 
         
        {/* About */} 
        <div> 
          <h3 className="font-semibold mb-3">About AgroStar</h3> 
          <p className="text-sm text-gray-400"> 
            AgroStar is an agriculture-focused e-commerce platform 
            connecting farmers, manufacturers, and customers with 
            high-quality farming products. 
          </p> 
        </div> 
 
        {/* Categories */} 
        <div> 
          <h3 className="font-semibold mb-3">Categories</h3> 
          <ul className="text-sm text-gray-400 space-y-2"> 
            <li>Seeds</li> 
            <li>Fertilizers</li> 
            <li>Pesticides</li> 
            <li>Farm Tools</li> 
          </ul> 
        </div> 
 
        {/* Help */} 
        <div> 
          <h3 className="font-semibold mb-3">Help</h3> 
          <ul className="text-sm text-gray-400 space-y-2"> 
            <li>My Orders</li> 
            <li>Returns</li> 
            <li>Shipping</li> 
            <li>Payments</li> 
          </ul> 
        </div> 
 
        {/* Contact */} 
        <div> 
          <h3 className="font-semibold mb-3">Contact</h3> 
          <ul className="text-sm text-gray-400 space-y-2"> 
            <li>Email: shreeinfotechsoftware.com</li> 
            <li>Phone: +91 98765 43210</li> 
            <li>35, akvira chouk,</li> 
            <li>darwa rode, </li>
            <li>yavatmal, 445001,</li>
            <li>India</li> 
          </ul> 
        </div> 
      </div> 
 
      {/* Bottom */} 
<div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400"> 
© {new Date().getFullYear()} AgroStar. All rights reserved. 
</div> 
</footer> 
); 
}
