import { business } from '../data/BusinessData'
export default function TapToCall() {
  return <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden"><a href={business.instagram} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-primary text-white w-full py-4 text-base font-bold shadow-lg">📞 DM on Instagram to Book</a></div>
}
