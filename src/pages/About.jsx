import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Leaf, Award, Users } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container about-hero-content">
                    <h1 className="fade-in">About Be Bold</h1>
                    <p className="fade-in" style={{ animationDelay: '0.2s' }}>
                        Redefining beauty with natural, sustainable, and luxurious products
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="about-story container">
                <div className="story-grid">
                    <div className="story-image">
                        <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80" alt="Our Story" />
                    </div>
                    <div className="story-content">
                        <h2>Our Story</h2>
                        <p>
                            Founded in 2020, Be Bold emerged from a simple belief: beauty should be bold, natural, and accessible to everyone.
                            We started in a small studio with a passion for creating products that not only enhance your natural beauty but also
                            respect the environment.
                        </p>
                        <p>
                            Today, we're proud to offer a curated collection of premium beauty products, each carefully formulated with
                            natural ingredients and backed by science. Our commitment to sustainability and ethical practices remains at
                            the heart of everything we do.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="about-values">
                <div className="container">
                    <h2 className="section-title">Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">
                                <Leaf size={40} />
                            </div>
                            <h3>100% Natural</h3>
                            <p>We use only the finest natural ingredients, free from harmful chemicals and toxins.</p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Heart size={40} />
                            </div>
                            <h3>Cruelty-Free</h3>
                            <p>Never tested on animals. We believe in beauty without compromise.</p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Award size={40} />
                            </div>
                            <h3>Premium Quality</h3>
                            <p>Every product is crafted with care and tested for excellence.</p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Users size={40} />
                            </div>
                            <h3>Community First</h3>
                            <p>We listen to our customers and continuously improve based on your feedback.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="about-mission container">
                <div className="mission-content">
                    <h2>Our Mission</h2>
                    <p className="mission-text">
                        To empower individuals to embrace their natural beauty through sustainable,
                        high-quality products that make you feel confident and beautiful every day.
                    </p>
                    <Link to="/products" className="btn btn-primary">Explore Our Products</Link>
                </div>
            </section>

            {/* Team Section */}
            <section className="about-team">
                <div className="container">
                    <h2 className="section-title">Meet Our Founders</h2>
                    <div className="team-grid">
                        <div className="team-member">
                            <img src="https://scontent.fpew4-1.fna.fbcdn.net/v/t39.30808-6/486102371_1415705112905064_5584158649306345995_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeE3Y9KV7QoXpwK3-7p7STLPi_5wJ-fgSa6L_nAn5-BJrjyMBEP10dkqQo65rrurxRMhStd9OAr9RHRsd3xuwFhr&_nc_ohc=sHOIPLYaVdIQ7kNvwGWh3ri&_nc_oc=AdmEYU4yYdDFv4LFlLk-J-6bt_8ZkMabxPlILgOfohRMNqqtszFGMxMq-WTggya2USk&_nc_zt=23&_nc_ht=scontent.fpew4-1.fna&_nc_gid=Xg6gwqx7ulbJO54jgG_v5g&oh=00_AflMiH7lk0QFRDeXysKR0u0ru8tWpHaCQYGmuRIWFvQK6Q&oe=693C2FB1" alt="Founder 1" />
                            <h3>Omar Zahid khan</h3>
                            <p className="team-role">Co-Founder & CEO</p>
                            <p>Passionate about natural beauty and sustainable business practices.</p>
                        </div>

                        <div className="team-member">
                            <img src="https://scontent.fpew4-1.fna.fbcdn.net/v/t39.30808-6/375977337_608169388057984_8858790726351684725_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF4di3mqrs4_u2MLeiuz0FNx4l77fm1y_HHiXvt-bXL8VBPKALfzhsuKqFu445v7PVLAidgEo1HaGyRWG97ZMX_&_nc_ohc=UokTjGfTGzQQ7kNvwHGo-YI&_nc_oc=AdmzNmmasJZTV3CCgEq2T1BCN8j8HnafVi3kXk8gm3w7NySDISkcHRkcmKC9JOZ17hQ&_nc_zt=23&_nc_ht=scontent.fpew4-1.fna&_nc_gid=yF_yVLs_tQfWU5eNfHl-Hg&oh=00_AfkluwfaetHEuLA_wEcJs9VXr7G4BY2RehClSAonCGTsvw&oe=693C3EC2" alt="Founder 2" />
                            <h3>Hissam Khan</h3>
                            <p className="team-role">Co-Founder & Chief Product Officer</p>
                            <p>Expert chemist dedicated to creating innovative, safe formulations.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
