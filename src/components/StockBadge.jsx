export default function StockBadge({ stock, critico = 5 }){
if (stock == null) return null
const danger = Number(stock) < Number(critico)
return (
<span className={`badge ${danger? 'text-bg-danger':'text-bg-secondary'}`}>
{danger? 'Crítico': 'OK'}
</span>
)
}