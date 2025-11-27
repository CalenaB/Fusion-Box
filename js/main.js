            $('#tel').mask('(00) 00000-0000', {
            placeholder: '(DDD) 12345-6789'
        });

            $('form').validate({
                rules: {
                nome: {
                    required: true
                },
                email: {
                    required: true,
                    email: true
                },
            },
            submitHandler: function (form) {
            alert("Que bom que estamos em contato!");
            form.reset();
            },
            invalidHandler: function (form, validator) {
            alert("Por favor, preencha os campos para prosseguir com o contato!");
            }
        })
