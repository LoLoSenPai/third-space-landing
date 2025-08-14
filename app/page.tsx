import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Check, Users, Diamond } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50 bg-transparent border-none">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-white">THIRD SPACE</div>

          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex bg-slate-800/50 backdrop-blur-sm rounded-full px-6 py-2 border border-slate-700/50">
              <div className="flex space-x-6">
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Home
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Products
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Resources
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Pricing
                </a>
              </div>
            </nav>

            <Button className="bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 text-purple-300 hover:bg-purple-600/30 hover:text-white shadow-lg shadow-purple-600/25 transition-all duration-200">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 md:pt-28 py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"></div>
        <div className="mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-slate-800 text-slate-300 border-slate-700">✨ BETA Version</Badge>
          <h1
            className="mx-auto text-5xl font-bold mb-6 leading-tight drop-shadow-2xl text-[#C8AFFF] text-center"
            style={{ textShadow: "0 0 40px rgba(147, 51, 234, 0.5)" }}
          >
            Build Web 3 Projects Effortlessly
            <br />
            with No-Code Tools
          </h1>
          <Button
            size="lg"
            className="bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 text-purple-300 hover:bg-purple-600/30 hover:text-white shadow-lg shadow-purple-600/25 transition-all duration-200 text-lg px-8 py-3 mb-12"
          >
            Get Started
          </Button>

          <div className="relative max-w-5xl mx-auto mb-8">
            <div className="relative rounded-2xl border border-slate-700 bg-slate-900/90
                backdrop-blur-sm overflow-hidden shadow-none
                filter drop-shadow-[0_-28px_60px_rgba(147,51,234,0.20)]">
              {/* Browser chrome */}
              <div className="bg-slate-800 px-4 py-3 flex items-center space-x-2 border-b border-slate-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="bg-slate-700 rounded px-3 py-1 text-xs text-slate-400 inline-block">
                    thirdspace.app
                  </div>
                </div>
              </div>

              {/* Dashboard content */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-semibold text-white mb-2">A CRM dashboard for engineering teams</h3>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    Deploy
                  </Button>
                </div>

                {/* Mock dashboard elements */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="bg-slate-800 rounded-lg p-3 text-center">
                    <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2 shadow-sm shadow-blue-500/50"></div>
                    <div className="text-xs text-slate-400">Pending</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-3 text-center">
                    <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2 shadow-sm shadow-green-500/50"></div>
                    <div className="text-xs text-slate-400">Active</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-3 text-center">
                    <div className="w-8 h-8 bg-purple-500 rounded-full mx-auto mb-2 shadow-sm shadow-purple-500/50"></div>
                    <div className="text-xs text-slate-400">Complete</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-3 text-center">
                    <div className="w-8 h-8 bg-orange-500 rounded-full mx-auto mb-2 shadow-sm shadow-orange-500/50"></div>
                    <div className="text-xs text-slate-400">Review</div>
                  </div>
                </div>

                {/* Mock sidebar and content area */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-slate-800 rounded-lg p-4 space-y-2">
                    <div className="h-2 bg-slate-600 rounded w-3/4"></div>
                    <div className="h-2 bg-slate-600 rounded w-1/2"></div>
                    <div className="h-2 bg-slate-600 rounded w-2/3"></div>
                  </div>
                  <div className="col-span-3 bg-slate-800 rounded-lg p-4">
                    <div className="h-3 bg-purple-500 rounded mb-3 w-1/3 shadow-sm shadow-purple-500/50"></div>
                    <div className="space-y-2">
                      <div className="h-2 bg-slate-600 rounded"></div>
                      <div className="h-2 bg-slate-600 rounded w-5/6"></div>
                      <div className="h-2 bg-slate-600 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-12 opacity-60">
            <img src="/brands/solanaLogo.svg" alt="Solana Logo" className="h-6 w-auto select-none" />
            <Image src="/brands/udLogo.png" alt="Unstoppable Domains Logo" width={150} height={30} />
            <Image src="/brands/phantomLogo.png" alt="Phantom Logo" width={150} height={30} />
            <Image src="/brands/metamaskLogoWhite.png" alt="MetaMask Logo" width={150} height={30} />
          </div>
        </div>
      </section>

      {/* What can you do section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <div className="text-center mb-4">
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30 shadow-lg shadow-purple-600/25">
              Features
            </Badge>
          </div>
          <h2 className="text-4xl text-[#C8AFFF] font-bold text-center mb-4">What can you do with Third Space?</h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Build amazing projects with our no-code tools that empower you to create and innovate effortlessly with Web
            3 projects on blockchain in one click with our user-friendly builder.
          </p>

          <div className="absolute left-1/2 transform -translate-x-1/2 w-96 h-32 bg-purple-600/20 rounded-full blur-3xl mb-8"></div>

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <Card className="md:col-span-2 bg-slate-900/60 border-slate-700 shadow-xl shadow-purple-600/10 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">Intuitive Design & Layout Customization</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Customize layouts with easy drag-and-drop tools, no coding required. Give personality to your
                    project by freeing yourself from the technical constraints.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/60 border-slate-700 shadow-xl shadow-purple-600/10 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">Extensive Template Library</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Choose from numerous professional templates for quick and easy customization. From landing pages to
                    marketplaces, you will find everything you need to build your project.
                  </p>
                  <div className="bg-slate-800 rounded-lg p-4 mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-300">25 Product</span>
                      <div className="text-xs bg-purple-600 text-white px-2 py-1 rounded">A CRM dashboard for...</div>
                    </div>
                    <div className="bg-slate-700 rounded p-3">
                      <div className="h-2 bg-purple-500 rounded mb-2 w-3/4 shadow-sm shadow-purple-500/50"></div>
                      <div className="h-1 bg-slate-600 rounded mb-1"></div>
                      <div className="h-1 bg-slate-600 rounded w-2/3"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-slate-900/60 border-slate-700 shadow-xl shadow-purple-600/10 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">Seamless Wallet Integration</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Integrate popular Web3 wallets for secure and easy user interactions. We make sure you have
                    everything you need to get started with the technology of our no-code tool.
                  </p>
                  <div className="bg-slate-800 rounded-lg p-4 mt-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-medium text-white">THIRD SPACE</div>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <div className="h-1 bg-slate-600 rounded flex-1"></div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div className="h-1 bg-slate-600 rounded flex-1"></div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="h-1 bg-slate-600 rounded flex-1"></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 bg-slate-900/60 border-slate-700 shadow-xl shadow-purple-600/10 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">Efficient Domains Management</h3>
                  <p className="text-slate-400 text-sm mb-4">
                    Manage and customize your domains effortlessly from our platform. Share your designs on all web 3
                    platforms with just one click and get your project live.
                  </p>
                  <div className="bg-slate-800 rounded-lg p-4 mt-4">
                    <div className="bg-white rounded p-3 mb-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-slate-800 font-medium">Where will you project your project?</span>
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-xs px-2 py-1">
                          Connect
                        </Button>
                      </div>
                      <div className="space-y-1">
                        <div className="h-1 bg-slate-300 rounded"></div>
                        <div className="h-1 bg-slate-300 rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-slate-700 rounded p-2">
                      <div className="h-1 bg-slate-600 rounded mb-1"></div>
                      <div className="h-1 bg-slate-600 rounded w-2/3"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-600/15 rounded-full blur-3xl"></div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-4">
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30 shadow-lg shadow-purple-600/25">
              Pricing
            </Badge>
          </div>
          <h2 className="text-4xl text-[#C8AFFF] font-bold text-center mb-4">The Perfect Plan For You</h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
            Discover affordable plans that empower you to create and innovate effortlessly with no-code Web 3 tools.
            Choose the plan that meets all your needs.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Freemium */}
            <Card className="bg-slate-900/60 border-slate-700 relative shadow-xl shadow-purple-600/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-white">Freemium</h3>
                <div className="flex items-center mb-6 gap-1.5">
                  <Image src="/usdcLogo.png" alt="USDC Logo" width={40} height={40} />
                  <span className="text-4xl font-thin text-white">0</span>
                  <span className="text-xl text-slate-400 ml-2">/month</span>
                </div>
                <Button
                  className="w-full mb-6 bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 text-purple-300 hover:bg-purple-600/30 hover:text-white shadow-lg shadow-purple-600/25 transition-all duration-200"
                  variant="outline"
                >
                  Get Started
                </Button>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Limited CMS access</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Test environments</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">1GB cloud storage</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Basic use of Smart Contract Solver</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/60 border-slate-700 relative shadow-xl shadow-purple-600/10 backdrop-blur-sm">
              <div className="absolute top-5 right-5">
                <Image
                  src="/gemme.png" // mets le chemin vers ton diamant
                  alt="Diamond"
                  width={28}
                  height={28}
                  className="select-none"
                />
              </div>

              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-white">Basic</h3>
                <div className="flex items-center mb-6 gap-1.5">
                  <Image src="/usdcLogo.png" alt="USDC Logo" width={40} height={40} />
                  <span className="text-4xl font-thin text-white">12.49</span>
                  <span className="text-xl text-slate-400 ml-2">/month</span>
                </div>
                <Button className="w-full mb-6 bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 text-purple-300 hover:bg-purple-600/30 hover:text-white shadow-lg shadow-purple-600/25 transition-all duration-200">
                  Get Started
                </Button>
                <div className="text-sm text-slate-400 mb-4">Everything in freemium +</div>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">1 customized domain</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Full access to Third Space</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">5GB cloud storage</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Smart Contracts (50 interactions/month)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Business */}
            <Card className="bg-slate-900/60 border-slate-700 relative shadow-xl shadow-purple-600/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-white">Business</h3>
                <div className="flex items-center mb-6 gap-1.5">
                  <Image src="/usdcLogo.png" alt="USDC Logo" width={40} height={40} />
                  <span className="text-4xl font-thin text-white">29.99</span>
                  <span className="text-xl text-slate-400 ml-2">/month</span>
                </div>
                <Button
                  className="w-full mb-6 bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 text-purple-300 hover:bg-purple-600/30 hover:text-white shadow-lg shadow-purple-600/25 transition-all duration-200"
                  variant="outline"
                >
                  Get Started
                </Button>
                <div className="text-sm text-slate-400 mb-4">Everything in basic +</div>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">3 customized domains</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Unlimited file uploads</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">100GB cloud storage</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-slate-300">Smart Contracts (500 interactions/month)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl text-[#C8AFFF] font-bold mb-12">Innovative Minds Behind Third Space</h2>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="w-64 h-64 mx-auto border-2 border-purple-500 rounded-full flex items-center justify-center shadow-2xl shadow-purple-600/30">
                <div className="text-center">
                  <Users className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                  <div className="text-sm text-slate-400">Our Team</div>
                </div>
              </div>
              <div className="absolute top-8 left-8 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/20">
                <div className="w-8 h-8 bg-purple-500 rounded-full shadow-sm shadow-purple-500/50"></div>
              </div>
              <div className="absolute top-8 right-8 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20">
                <div className="w-8 h-8 bg-blue-500 rounded-full shadow-sm shadow-blue-500/50"></div>
              </div>
              <div className="absolute bottom-8 left-16 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20">
                <div className="w-8 h-8 bg-green-500 rounded-full shadow-sm shadow-green-500/50"></div>
              </div>
              <div className="absolute bottom-8 right-16 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20">
                <div className="w-8 h-8 bg-orange-500 rounded-full shadow-sm shadow-orange-500/50"></div>
              </div>
            </div>
            <p className="text-slate-400 mt-8 max-w-lg mx-auto">
              Meet the passionate team of developers, designers, and blockchain experts who are revolutionizing the
              no-code Web3 space.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex justify-center">
          <div className="w-[50%] max-w-5xl h-40 bg-purple-600/20 blur-[100px] rounded-full self-center" />
        </div>

        <div className="mx-auto w-full max-w-3xl relative z-10">
          <div className="text-center mb-4">
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30 shadow-lg shadow-purple-600/25">
              FAQs
            </Badge>
          </div>

          <h2
            className="text-4xl text-[#C8AFFF] font-bold text-center mb-12"
            style={{ textShadow: "0 0 30px rgba(147,51,234,.3)" }}
          >
            Frequently Asked Questions
          </h2>

          <Accordion type="single" collapsible className="space-y-6">
            {/* Item */}
            <AccordionItem value="item-1" className="border-0">
              <AccordionTrigger
                className="
            w-full rounded-2xl px-6 py-5 text-left text-lg font-semibold
            bg-gradient-to-b from-black/20 to-white/10 hover:bg-white/7.5 transition
            border border-white/10
            data-[state=open]:bg-white/8
            flex items-center justify-between
          "
              >
                How do I get started with Third Space?
              </AccordionTrigger>

              <AccordionContent className="px-2 pt-4 pb-1 text-slate-300/80 leading-relaxed">
                Join thousands of satisfied users who rely on our platform for their personal and professional productivity
                needs. Simply sign up for a free account, choose from our extensive template library, and start building your
                Web3 project immediately. Our intuitive drag-and-drop interface makes it easy to get started, and our
                comprehensive documentation will guide you through every step of the process.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-0">
              <AccordionTrigger className="w-full rounded-2xl px-6 py-5 text-left text-lg font-semibold bg-gradient-to-b from-black/20 to-white/10 hover:bg-white/7.5 border border-white/10">
                What can I build using Third Space?
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-4 pb-1 text-slate-300/80 leading-relaxed">
                You can build a wide variety of Web3 applications including DeFi platforms, NFT marketplaces, DAOs,
                decentralized social networks, token launchpads, and much more…
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-0">
              <AccordionTrigger className="w-full rounded-2xl px-6 py-5 text-left text-lg font-semibold bg-gradient-to-b from-black/20 to-white/10 hover:bg-white/7.5 border border-white/10">
                Do I need to know how to code to use your Web3 Builder?
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-4 pb-1 text-slate-300/80 leading-relaxed">
                Absolutely not! Third Space is designed specifically for non-technical users…
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-0">
              <AccordionTrigger className="w-full rounded-2xl px-6 py-5 text-left text-lg font-semibold bg-gradient-to-b from-black/20 to-white/10 hover:bg-white/7.5 border border-white/10">
                Do you offer any templates or pre-built solutions?
              </AccordionTrigger>
              <AccordionContent className="px-2 pt-4 pb-1 text-slate-300/80 leading-relaxed">
                Yes! We offer an extensive library of professionally designed templates…
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-bold mb-4">THIRD SPACE</div>
              <p className="text-slate-400 text-sm">Building the future of Web3 with no-code tools.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 flex items-center justify-between">
            <p className="text-slate-400 text-sm">© 2024 Third Space. All rights reserved.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.178 1.555-3.594 1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
