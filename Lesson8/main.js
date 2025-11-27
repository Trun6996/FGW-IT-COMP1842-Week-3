const app = Vue.createApp({
    data (){         // Nguyen Thanh Trung -GCS230397
        return {
            cart: 0, 
            product: 'Boots',
            brand: 'Vue Mastery',
            // <!-- Task 2 Challenge --> 
            description: 'Warm and cozy boots for winter',
            selectedVariant: 0,
            inventory: 100,
            inStock : true,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                {id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50},
                {id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0},
            ],
            //  <!-- Task 3 Challenge -->
            url :'https://www.bbc.com/sport/football/42467566',
            //  <!-- Task 4 Challenge -->           
            OnSale : true,
            sale : 'On Sale',
             //  <!-- Task 5 Challenge -->
            sizes:[
                {id:1,type :'Small'}, 
                {id:2, type :'Medium'}, 
                {id:3,  type :'Large'},],
            selectedVariant: 0,
        }
            outOfStockImg     
    },
    methods:{
        addToCart(){
            this.cart += 1
        },
        // <! Task 6 Challenge -->
        removeFromCart(){
            if(this.cart > 0){
                this.cart -= 1
            }
        },

        updateVariant(index){
            this.selectedVariant = index
        }
    }, 
    computed:{
        // <! Task 8 Challenge --> // Ng Thanh Trung - GCS230397
        title(){ 
            if (this.OnSale){
            return this.brand + ' ' + this.product  +' ' + 'is on Sale'
        } else{
            return this.brand + ' ' + this.product
        }
        },
        image(){
            return this.variants[this.selectedVariant].image
        },
        inStock(){
            return this.variants[this.selectedVariant].quantity
        }
    }
})