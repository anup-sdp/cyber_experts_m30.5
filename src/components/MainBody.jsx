import ListAddIcon from './icons/ListAddIcon'


const MainBody=({ experts=[], handleAdd})=>{

	return(
		<div>			
			<h2 className="text-xl">Total experts: {experts.length}</h2>
			<div className="p-6 min-h-screen">
				<div className="flex flex-wrap -mx-4">
					{experts.map((ex) => (
						<div key={ex.id} className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-6">
							<div className="bg-white shadow-lg rounded-xl p-4 flex flex-col justify-between">
								<img src={ex.img} alt={ex.name} className="w-28 h-28 object-cover rounded-xl block"/>
								<div>					
									<h2 className="text-lg font-semibold my-4">{ex.name}</h2>
									<p className="text-sm text-gray-500">{ex.designation}</p>
									<p className="mt-2 text-sm text-gray-600"><span className="font-medium">Location:</span> {ex.address}</p>                  
								</div>
								<div className="mt-3 flex items-center justify-between text-sm text-gray-700">
									<span>Age: <span className="font-medium">{ex.age}</span></span>
									<span className="font-medium">salary: ${ex.salary}</span>				  
								</div>
								<button onClick={()=> handleAdd(ex)} className="w-auto self-start m-3 px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md">
									<span className='flex gap-x-1'><ListAddIcon/> add</span>									
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);


}
export default MainBody;


/*
<ul>
	{
		experts.map((expert,index)=>(
			<li key={index}>{expert.id} {expert.name}</li>
		))
	}
</ul>
*/