export default function Features() {

const features=[
"Real-Time Monitoring",
"AI Analytics",
"Predictive Maintenance",
"Cloud Dashboard",
"Industrial Alerts",
"Reports"
]

return(

<section id="features" className="py-20">

<h2 className="text-4xl text-center font-bold">

Features

</h2>

<div className="grid grid-cols-3 gap-6 mt-12">

{
features.map((item)=>(
<div className="shadow p-6 rounded">

<h3 className="font-bold">

{item}

</h3>

</div>
))
}

</div>

</section>

)

}