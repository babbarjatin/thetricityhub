
import Card from "@/components/ui/Card";

interface Props {
summary: {
premium: number;
gold: number;
monthlyRevenue: number;
yearlyRevenue: number;
expiringSoon: number;
};
}

export default function SubscriptionSummary({
summary,
}: Props) {
return ( 
<Card accent="green">

  <h2 className="text-xl font-bold mb-6">
    💎 Subscription Summary
  </h2>

  <div className="space-y-5">

    <div className="flex justify-between"> 
      <span>🆓 Free</span> 
      <span className="font-semibold">{summary.free}
        </span> 
      </div>

    <div className="flex justify-between">
      <span>Premium Plans</span>
      <strong>{summary.premium}</strong>
    </div>

    <div className="flex justify-between">
      <span>Gold Plans</span>
      <strong>{summary.gold}</strong>
    </div>
  <hr/>

  <div className="flex justify-between text-green-600 font-bold"> 
    <span>Monthly Revenue</span> 
    <span>₹{summary.monthlyRevenue.toLocaleString()}</span> 
    </div> <div className="flex justify-between text-blue-600 font-bold"> <span>Yearly Projection</span> <span>₹{summary.yearlyRevenue.toLocaleString()}</span> </div>

    <div className="flex justify-between">
      <span>Total Revenue</span>
      <strong>₹{summary.monthlyRevenue.toLocaleString()}</strong>
    </div>

    

  </div>

</Card>


);
}
