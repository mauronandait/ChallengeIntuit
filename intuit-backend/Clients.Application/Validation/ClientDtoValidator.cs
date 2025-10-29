using Clients.Application.DTOs;
using FluentValidation;
using System.Text.RegularExpressions;

namespace Clients.Application.Validation;

public class ClientDtoValidator : AbstractValidator<ClientDto>
{
    public ClientDtoValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(200);
        RuleFor(x => x.MobilePhone).NotEmpty().MaximumLength(30);
        RuleFor(x => x.Cuit)
            .NotEmpty()
            .Must(BeValidCuit).WithMessage("CUIT inválido. Formato esperado: 11-11111111-1 o 11111111111");
        RuleFor(x => x.BirthDate)
            .Cascade(CascadeMode.Stop)
            .NotNull()
            .WithMessage("La fecha de nacimiento es obligatoria")
            .Must(d => d!.Value.Year >= 1900 && d!.Value <= DateOnly.FromDateTime(DateTime.Today))
            .WithMessage("Fecha de nacimiento inválida");
    }

    private bool BeValidCuit(string cuit)
    {
        if (string.IsNullOrWhiteSpace(cuit)) return false;
        cuit = cuit.Replace("-", "");
        return Regex.IsMatch(cuit, "^\\d{11}$");
    }
}
