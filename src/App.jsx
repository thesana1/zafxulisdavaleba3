import { useState } from 'react'
import './App.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

function App() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "How many team members can I invite?",
      answer: "You can invite up to 5 team members on the free plan and unlimited members on the premium plan."
    },
    {
      question: "What is the maximum file upload size?",
      answer: "No more than 2GB. All files in your account must fit your allotted storage space."
    },
    {
      question: "How do I reset my password?",
      answer: "Click 'Forgot Password' on the login screen and follow the instructions."
    },
    {
      question: "Can I cancel my subscription?",
      answer: "Yes, you can cancel anytime from your account settings."
    },
    {
      question: "Do you provide additional support?",
      answer: "Yes, we offer 24/7 email support and live chat for premium users."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="container">
      <div className='image'>
        <img className='x1' src="/public/images/image.svg" alt="illustration-hero" border="0" />
        <img className= 'x2 'src="/public/images/image2.svg" alt="" />
      </div>
      <div className="header">
        <h1>FAQ</h1>
        {faqs.map((faq, index) => (
          <div key={index} style={{ width: "100%", textAlign: "left" }}>
            <h3>
              {faq.question}
              <button onClick={() => toggleFAQ(index)}>
                <i className={`fa-solid ${openIndex === index ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
              </button>
            </h3>
            
            {}
            <div className={`answer-wrapper ${openIndex === index ? "open" : ""}`}>
              <p className="answer">{faq.answer}</p>
            </div>

            <div className="line"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
