import React from 'react';
import { cards } from './CardGrid';
import { Link } from 'react-router-dom';

const ThingsToKnow = () => {
  return (
    <section className="pt-5 bg-light ThingsToKnow">
      <div className="container d-flex justify-content-center flex-column w-50 text-center title-sect">
        <h2 className="mb-2 text-blue">Things to Know</h2>
        <div>
          <img src="assets/images/decore.png" alt="" className="img-fluid mb-4" />
        </div>
        <p className="lead text-dark fs-6">
          Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
          qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
        </p>
      </div>

      <div className="container my-5">
        <div className="row">
          {cards.map((v, i) => (
            <div className="col-md-4 mb-4">
              <div className="card h-100 custom-card">
                <img src={v.image} alt={v.title} className="card-img-top" />
                <div className="card-body custom-card-body">
                  <h5 className="card-title">{v.title}</h5>
                  <p className="card-text">{v.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThingsToKnow;
