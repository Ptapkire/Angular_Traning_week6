export class Footer {
        public heading!: string;
        public paragraph!: string;
        public deadline!: string;
        public email!: string;
        //box parts
        public boxhead1!: string;
        public boxhead2!: string;
        public boxbody1!: string;
        public boxbody2!: string;

        //mail input
        public mail!: string;
        constructor(){
            this.deadline = '9:00 PM';
            this.heading = 'Ready to get insured? Submit your request and hear back as soon as tomorrow';
            this.paragraph = 'Get a response tomorrow if you submit by ' + this.deadline + ' today. I If we receive after ' + this.deadline + ' will get a response the following day.'
            this.boxhead1 = 'We have the best prices';
            this.boxbody1 = 'Our wealth plans offers are priced the same everywhere else.';
            this.boxhead2 = 'We keep things simple';
            this.boxbody2 = 'We\'re committed to letting you manage your wealth as simple as can be.';

        }
    }
    

