export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Parisienne&family=Cormorant+Garamond:wght@300;400;500;600&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: linear-gradient(
            135deg,
            #fff0f5 0%,
            #ffe4e1 50%,
            #f8e8ff 100%
          );
          min-height: 100vh;
        }

        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        .heart {
          position: fixed;
          color: rgba(214, 51, 108, 0.12);
          font-size: 40px;
          animation: float 12s linear infinite;
          pointer-events: none;
        }

        .heart:nth-child(1) { left: 10%; animation-delay: 0s; }
        .heart:nth-child(2) { left: 30%; animation-delay: 3s; }
        .heart:nth-child(3) { left: 50%; animation-delay: 6s; }
        .heart:nth-child(4) { left: 70%; animation-delay: 9s; }
        .heart:nth-child(5) { left: 90%; animation-delay: 2s; }

        @keyframes float {
          from {
            transform: translateY(100vh);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          to {
            transform: translateY(-120vh);
            opacity: 0;
          }
        }

        .card {
          width: 100%;
          max-width: 900px;
          background: rgba(255,255,255,0.82);
          backdrop-filter: blur(15px);
          border-radius: 30px;
          padding: 60px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.08);
          text-align: center;
          animation: fadeIn 2s ease;
          position: relative;
          z-index: 2;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .title {
          font-family: 'Parisienne', cursive;
          font-size: 6rem;
          color: #d6336c;
          margin-bottom: 40px;
          line-height: 1;
        }

        .content {
          font-family: 'Cormorant Garamond', serif;
          color: #4b2e39;
          font-size: 1.6rem;
          line-height: 2;
        }

        .content p {
          margin-bottom: 18px;
        }

        strong {
          color: #c2185b;
        }

        .signature {
          margin-top: 40px;
          font-family: 'Parisienne', cursive;
          font-size: 3rem;
          color: #d6336c;
        }

        @media (max-width: 768px) {

          .container {
            padding: 15px;
          }

          .card {
            padding: 25px;
            border-radius: 20px;
          }

          .title {
            font-size: 3.5rem;
            margin-bottom: 25px;
          }

          .content {
            font-size: 1.15rem;
            line-height: 1.8;
          }

          .content p {
            margin-bottom: 12px;
          }

          .signature {
            font-size: 2.2rem;
          }

          .heart {
            font-size: 24px;
          }
        }

        @media (max-width: 480px) {

          .title {
            font-size: 3rem;
          }

          .content {
            font-size: 1.05rem;
            line-height: 1.7;
          }

          .card {
            padding: 20px;
          }

          .signature {
            font-size: 2rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="heart">♥</div>
        <div className="heart">♥</div>
        <div className="heart">♥</div>
        <div className="heart">♥</div>
        <div className="heart">♥</div>

        <div className="card">
          <h1 className="title">For You</h1>

          <div className="content">
            <p>
              To the girl I used to call <strong>Shugarr</strong>,
            </p>

            <br />

            <p>There are people we meet and eventually forget.</p>

            <p>
              Then there are people who quietly become part of our everyday
              lives without us realizing it.
            </p>

            <p>You were one of those people for me.</p>

            <br />

            <p>
              What started as conversations became something I looked forward
              to every day.
            </p>

            <p>A message from you could change my mood.</p>

            <p>A call with you could make a difficult day feel lighter.</p>

            <p>
              Somewhere along the way, you stopped being just someone I talked
              to and became someone I genuinely cared about.
            </p>

            <br />

            <p>I loved the little things.</p>

            <p>The way you spoke.</p>

            <p>The way you laughed.</p>

            <p>The way you would tell me about your day.</p>

            <p>The way I would find myself waiting to hear from you.</p>

            <br />

            <p>
              I called you <strong>Shugarr</strong> because it felt right.
            </p>

            <p>
              It became my name for you, something that belonged only to our
              conversations and our memories.
            </p>

            <p>
              And I will always remember your shugar sholushaan, and our secret
              word, peacock — little pieces of us that will always stay with me.
            </p>

            <br />

            <p>
              You probably never realized how much those moments meant to me.
            </p>

            <br />

            <p>
              I crossed cities, schedules, and eventually countries because
              being around you felt worth it.
            </p>

            <p>
              Every conversation, every call, every memory became something I
              carried with me.
            </p>

            <br />

            <p>Life doesn’t always give us the endings we hope for.</p>

            <p>
              Sometimes people come into our lives, leave a mark on our hearts,
              and then continue on a different path.
            </p>

            <p>But even when things change, the memories remain.</p>

            <br />

            <p>
              This website will stand as a testament of my everlasting love to
              you.
            </p>

            <p>It isn’t about asking for anything.</p>

            <p>It’s not about changing the past.</p>

            <p>
              It’s simply a place to remember someone who once meant the world
              to me.
            </p>

            <br />

            <p>Someone who made me smile.</p>

            <p>Someone who made ordinary days feel special.</p>

            <p>Someone I will always remember as my Shugarr.</p>

            <div className="signature">— Anonymous</div>
          </div>
        </div>
      </div>
    </>
  );
}