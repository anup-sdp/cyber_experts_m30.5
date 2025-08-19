import DeleteIcon from './icons/DeleteIcon'


const Cart=({cartList, handleRemove, totalPrice=0})=>{

	return(
		<div className='bg-gray-200 rounded-xl p-3'>
			<h3 className='text-xl'>Experts Added: {cartList.length}</h3>
			<h3 className='text-xl'>Total Cost: ${totalPrice}</h3>
			{cartList.length === 0 && <p>CartList is empty. add experts</p>}
			{
				cartList.map((cl)=>(
					<div key={cl.id} className="my-3 bg-gray-100 p-2 flex items-center justify-between rounded-md">
						<img src={cl.img} alt={cl.name} className="w-12 h-12 object-cover rounded-full block"/>
						<span>{cl.name}</span>						
						<span>${cl.salary}</span>
						<span>
							<button className="px-2 py-1 text-red-500 hover:text-red-700 rounded-md" onClick={()=> handleRemove(cl.id)}><DeleteIcon/></button>
						</span>						
					</div>
				))				
			}
			
			{
				cartList.length > 0 && 
				(
					<button 
						onClick={()=> alert('Your Cyber Security list confirmed!')} 
						className='bg-purple-500 hover:bg-purple-600 text-white text-sm px-2 py-1 my-5 rounded-md block mx-auto'
					>
						confirm list
					</button>
				)
			}
		</div>
	);
}
export default Cart;