import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  TrendingUp,
  Users,
  GraduationCap,
  Headphones,
  Target,
  Trophy,
  LineChart,
  CheckCircle,
  Mail,
  Send,
  Download,
  Brain,
  BarChart3,
  UserCheck,
  DollarSign,
  MessageCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  viewport: { once: true },
};

const StockTicker = () => {
  const stocks = [
    { symbol: "EUR/USD", price: "1.0854", change: "+0.32%" },
    { symbol: "GBP/USD", price: "1.2634", change: "-0.15%" },
    { symbol: "USD/JPY", price: "149.82", change: "+0.58%" },
    { symbol: "AUD/USD", price: "0.6542", change: "+0.21%" },
    { symbol: "USD/CAD", price: "1.3654", change: "-0.09%" },
    { symbol: "NZD/USD", price: "0.6128", change: "+0.17%" },
    { symbol: "EUR/GBP", price: "0.8593", change: "+0.44%" },
    { symbol: "BTC/USD", price: "43,250", change: "+1.82%" },
  ];

  return (
    <div className="bg-zinc-950 border-b border-zinc-800 overflow-hidden">
      <div className="flex animate-scroll whitespace-nowrap py-3">
        {[...stocks, ...stocks, ...stocks].map((stock, idx) => (
          <div key={idx} className="inline-flex items-center mx-6">
            <span className="text-yellow-500 font-semibold mr-2">
              {stock.symbol}
            </span>
            <span className="text-white mr-2">{stock.price}</span>
            <span
              className={
                stock.change.startsWith("+")
                  ? "text-green-500"
                  : "text-red-500"
              }
            >
              {stock.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <StockTicker />

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: "url('/hero-bg.png')",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <img
              src="/logo.png"
              alt="Flipp FX"
              className="h-32 mx-auto mb-8"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            <span className="text-yellow-500">MONEY GO</span>{" "}
            <span className="text-white">BACK HOME</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-8"
          >
            <p className="text-2xl md:text-3xl font-semibold text-white mb-2">
              FLIPP FX
            </p>
            <p className="text-lg md:text-xl text-zinc-300">
              We Keep It Lifting Others
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-6 text-lg"
            >
              Get Started
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our Services
            </h2>
            <p className="text-zinc-400 max-w-3xl mx-auto text-lg">
              We are a team of experienced forex traders, analysts, and
              educators who are passionate about helping others succeed in the
              market. Our company was founded on the principles of transparency,
              integrity, and excellence, and we are dedicated to empowering
              those seeking to achieve their financial goals.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 hover:border-yellow-500 transition-all duration-300 h-full">
                <div className="bg-yellow-500 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-yellow-500">
                  Trading Signals
                </h3>
                <p className="text-zinc-300">
                  Our team analyzes the markets daily and identifies high
                  probability trade opportunities. Each signal comes with
                  detailed entry, stop-loss and take profit levels. Our monthly
                  target is 2000 pips.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 hover:border-yellow-500 transition-all duration-300 h-full">
                <div className="bg-yellow-500 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-yellow-500">
                  Our Community
                </h3>
                <p className="text-zinc-300">
                  Join our exclusive Telegram channel to connect with other
                  traders and share ideas and experiences. Our community is
                  supportive with other traders, where ideas and experiences are
                  shared regularly.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 hover:border-yellow-500 transition-all duration-300 h-full">
                <div className="bg-yellow-500 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <GraduationCap className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-yellow-500">
                  Mentorship Programme
                </h3>
                <p className="text-zinc-300">
                  Learn to trade like a pro with our comprehensive mentorship
                  program. We provide personalized education and support to help
                  you develop the skills and confidence needed to trade
                  independently.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 hover:border-yellow-500 transition-all duration-300 h-full">
                <div className="bg-yellow-500 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Headphones className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-yellow-500">
                  24/7 Support
                </h3>
                <p className="text-zinc-300">
                  Our team is available around the clock to provide support and
                  answer any questions you may have. We are committed to
                  ensuring that you have everything you need to succeed in the
                  markets.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Free Material
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Download our comprehensive Market Psychology guide and start your
              trading journey with expert insights
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto bg-zinc-900 rounded-2xl overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-bold mb-4 text-yellow-500">
                  Market Psychology
                </h3>
                <p className="text-zinc-300 mb-6">
                  Understanding market psychology is crucial for successful
                  trading. This comprehensive guide reveals the mental framework
                  needed to navigate the forex markets with confidence.
                </p>
                <Button
                  size="lg"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Free PDF
                </Button>
              </div>
              <div className="p-8 md:p-0">
                <img
                  src="/psychology-book.png"
                  alt="Market Psychology Book"
                  className="w-full max-w-sm mx-auto"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <img
                src="/trader-charts.png"
                alt="Trading Strategy"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our <span className="text-yellow-500">Strategy</span>
              </h2>
              <p className="text-zinc-300 text-lg mb-6">
                Our trading strategy is built on years of experience and proven
                methodologies. We combine technical analysis, fundamental
                analysis, and market sentiment to identify high-probability
                trade setups.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Multi-Timeframe Analysis
                    </h4>
                    <p className="text-zinc-400">
                      We analyze multiple timeframes to identify the overall
                      trend and optimal entry points
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Risk Management
                    </h4>
                    <p className="text-zinc-400">
                      Strict risk management protocols ensure capital
                      preservation on every trade
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Market Psychology
                    </h4>
                    <p className="text-zinc-400">
                      Understanding trader psychology helps us anticipate market
                      movements
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Master <span className="text-yellow-500">Market Psychology</span>
              </h2>
              <p className="text-zinc-300 text-lg mb-6">
                The difference between successful and unsuccessful traders often
                comes down to psychology. Understanding how emotions drive
                market movements is the key to consistent profitability.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Brain className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Emotional Control
                    </h4>
                    <p className="text-zinc-400">
                      Learn to manage fear and greed, the two emotions that
                      destroy most trading accounts
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Target className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Discipline & Patience
                    </h4>
                    <p className="text-zinc-400">
                      Develop the discipline to stick to your plan and the
                      patience to wait for quality setups
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Trophy className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Winning Mindset
                    </h4>
                    <p className="text-zinc-400">
                      Cultivate the mindset of a professional trader focused on
                      long-term success
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeInUp}>
              <img
                src="/psychology-book.png"
                alt="Market Psychology"
                className="rounded-2xl shadow-2xl max-w-md mx-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6 text-center">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-yellow-500">85%</span> Accuracy
            </h2>
            <p className="text-2xl text-zinc-300 mb-8">
              Our signals maintain an industry-leading 85% accuracy rate
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <Card className="bg-zinc-800 border-zinc-700 p-8">
                <LineChart className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-2 text-yellow-500">
                  2000+
                </h3>
                <p className="text-zinc-300">Pips Monthly Target</p>
              </Card>
              <Card className="bg-zinc-800 border-zinc-700 p-8">
                <Target className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-2 text-yellow-500">85%</h3>
                <p className="text-zinc-300">Signal Accuracy Rate</p>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Join Our <span className="text-yellow-500">Free</span> Community
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Get access to free trading resources, market analysis, and connect
              with thousands of traders in our Telegram community
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="max-w-2xl mx-auto bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-12 text-center border border-yellow-500/20"
          >
            <MessageCircle className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">Telegram Channel</h3>
            <p className="text-zinc-300 mb-8 text-lg">
              Join our active Telegram community for free signals, market
              updates, and trading discussions
            </p>
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8"
            >
              <Send className="mr-2 h-5 w-5" />
              Join Telegram
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-yellow-500">Impact</span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Numbers that speak for themselves
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 text-center hover:border-yellow-500 transition-all duration-300">
                <TrendingUp className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2 text-yellow-500">
                  500+
                </h3>
                <p className="text-zinc-300 text-lg">Trading Signals</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 text-center hover:border-yellow-500 transition-all duration-300">
                <BarChart3 className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2 text-yellow-500">
                  24K+
                </h3>
                <p className="text-zinc-300 text-lg">Monthly Pips</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 text-center hover:border-yellow-500 transition-all duration-300">
                <UserCheck className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2 text-yellow-500">
                  1000+
                </h3>
                <p className="text-zinc-300 text-lg">Active Students</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-800 border-zinc-700 p-8 text-center hover:border-yellow-500 transition-all duration-300">
                <DollarSign className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2 text-yellow-500">
                  85%
                </h3>
                <p className="text-zinc-300 text-lg">Take Profit Rate</p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <img
                src="/verification-team.png"
                alt="Verification Team"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why <span className="text-yellow-500">Choose Us</span>
              </h2>
              <p className="text-zinc-300 text-lg mb-8">
                Trading is not just about technical analysis and chart patterns.
                It's about mastering your psychology, managing risk effectively,
                and having the discipline to execute your strategy consistently.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Proven Track Record
                    </h4>
                    <p className="text-zinc-400">
                      Years of consistent results with verified performance
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Transparent Operations
                    </h4>
                    <p className="text-zinc-400">
                      All trades are posted in real-time with full transparency
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Comprehensive Education
                    </h4>
                    <p className="text-zinc-400">
                      Learn from experienced traders who genuinely care about
                      your success
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-yellow-500 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Supportive Community
                    </h4>
                    <p className="text-zinc-400">
                      Join a community of like-minded traders on the same
                      journey
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900">
        <div className="container mx-auto px-6">
          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl p-12 md:p-16 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-xl text-black/80 mb-8">
              Join thousands of traders who have elevated their trading game
              with Flipp FX
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-black hover:bg-zinc-800 text-white font-semibold px-8"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-black text-black hover:bg-black hover:text-white font-semibold px-8"
              >
                <Send className="mr-2 h-5 w-5" />
                Join Telegram
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-zinc-950 border-t border-zinc-800 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center space-y-8">
            <img src="/logo.png" alt="Flipp FX" className="h-16" />

            <div className="flex flex-wrap justify-center gap-6">
              <span className="text-zinc-400">Supported Payment Methods:</span>
              <div className="flex items-center gap-4">
                <div className="bg-white px-3 py-1 rounded text-black font-semibold text-sm">
                  VISA
                </div>
                <div className="bg-white px-3 py-1 rounded text-black font-semibold text-sm">
                  MASTERCARD
                </div>
                <div className="bg-white px-3 py-1 rounded text-black font-semibold text-sm">
                  PAYPAL
                </div>
                <div className="bg-white px-3 py-1 rounded text-black font-semibold text-sm">
                  CRYPTO
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-zinc-400">
              <a href="#" className="hover:text-yellow-500 transition-colors">
                About
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors">
                Services
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors">
                Contact
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors">
                Terms of Service
              </a>
            </div>

            <div className="text-center text-zinc-500 text-sm">
              <p>© 2024 Flipp FX. All rights reserved.</p>
              <p className="mt-2">
                Trading forex involves risk. Past performance is not indicative
                of future results.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
