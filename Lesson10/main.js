const app = Vue.createApp({
    data (){         // Nguyen Thanh Trung -GCS230397
        return {
            cart: [], 
            premium: true
        }
            outOfStockImg     
    },
    methods:{
        updateCart(id){
            this.cart.push(id)
        },
    // <! Task 10 Challenge -->
        removeItem(id){
            const index = this.cart.indexOf(id)
            if (index > -1){
                this.cart.splice(index, 1)
            }
        }
    },
    computed:{
        // <! Task 8 Challenge -->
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