package br.com.ironwolf;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.Instant;

@Entity
public class Orcamento {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank @Size(max = 100) private String nome;
    @NotBlank @Size(max = 30) private String telefone;
    @NotBlank @Size(max = 60) private String produto;
    @NotNull @Positive private Integer quantidade;
    @Size(max = 1000) @Column(length = 1000) private String detalhes;
    private Instant criadoEm;

    @PrePersist void aoCriar() { criadoEm = Instant.now(); }

    public Long getId() { return id; }
    public Instant getCriadoEm() { return criadoEm; }
    public String getNome() { return nome; }
    public void setNome(String v) { nome = v; }
    public String getTelefone() { return telefone; }
    public void setTelefone(String v) { telefone = v; }
    public String getProduto() { return produto; }
    public void setProduto(String v) { produto = v; }
    public Integer getQuantidade() { return quantidade; }
    public void setQuantidade(Integer v) { quantidade = v; }
    public String getDetalhes() { return detalhes; }
    public void setDetalhes(String v) { detalhes = v; }
}
