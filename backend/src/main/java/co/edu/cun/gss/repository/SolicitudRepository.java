package co.edu.cun.gss.repository;

import co.edu.cun.gss.domain.Solicitud;
import co.edu.cun.gss.domain.enums.EstadoSolicitud;
import co.edu.cun.gss.domain.enums.PrioridadSolicitud;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SolicitudRepository extends JpaRepository<Solicitud, Long> {
    boolean existsByClienteId(Long clienteId);
    List<Solicitud> findByEstado(EstadoSolicitud estado);
    List<Solicitud> findByPrioridad(PrioridadSolicitud prioridad);
    List<Solicitud> findByEstadoAndPrioridad(EstadoSolicitud estado, PrioridadSolicitud prioridad);
    long countByEstado(EstadoSolicitud estado);
}
