import React from 'react';

/** Small picture of FormWiz asking a question and filling in the answer. */
const FormDemo: React.FC = () => (
  <div className="ep-formdemo" aria-hidden="true">
    <p className="ask">What name should go on the form?</p>
    <p className="say">Rosa Delgado</p>
    <dl><dt>Full name</dt><dd>Rosa Delgado</dd><dt>Date</dt><dd /></dl>
  </div>
);

export default FormDemo;
